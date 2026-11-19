"""Forward-merge conflict check for GitLab.

Simulates the forward-merge cascade locally with `git merge-tree` and reports
only the conflicts the merge request itself introduces.

A second pass cascades the base branch alone, so conflicts that already exist
between the release branches can be subtracted out.

Required environment variables (from CI job):
  GITLAB_API_URL      — $CI_API_V4_URL
  GITLAB_SERVER_URL   — $CI_SERVER_URL
  GITLAB_TOKEN        — Project Access Token with 'api' scope (masked CI var)
  PROJECT_ID          — $CI_PROJECT_ID (numeric)
  PROJECT_PATH        — $CI_PROJECT_PATH (group/project)
  MR_IID              — $CI_MERGE_REQUEST_IID
  CI_JOB_TOKEN        — automatically set by GitLab CI, used for git clone
"""

import base64
import os
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.parse

import requests
import yaml

API      = os.environ["GITLAB_API_URL"]
SERVER   = os.environ.get("GITLAB_SERVER_URL", "").rstrip("/")
TOKEN    = os.environ["GITLAB_TOKEN"]
GIT_TOK  = os.environ.get("CI_JOB_TOKEN", TOKEN)
PROJECT  = os.environ["PROJECT_ID"]
PROJ_PATH = os.environ.get("PROJECT_PATH", "")
ENTRY_MR = int(os.environ["MR_IID"])

CLONE_FILTER     = os.environ.get("CONFLICT_CHECK_FILTER", "tree:0")
MAX_LISTED_FILES = int(os.environ.get("CONFLICT_CHECK_MAX_FILES", "40"))

HEADERS = {
    "Authorization": f"Bearer {TOKEN}",
    "Content-Type":  "application/json",
}

BASE          = f"{API}/projects/{urllib.parse.quote(str(PROJECT), safe='')}"
BLOCK_LABEL   = "forward-conflict-blocked"
STATUS_CTX    = "forward-merge/conflict-check"
MARKER        = "<!-- forward-merge-conflict-check -->"
LEGACY_MARKER = "🚫 **This MR is blocked — forward-merge conflicts detected**"


def slug(branch):
    return branch.replace("/", "-")


# ── GitLab API ─────────────────────────────────────────────────────────────────

def api_get(url, **params):
    r = requests.get(url, headers=HEADERS, params=params or None, timeout=30)
    r.raise_for_status()
    return r.json()


def api_paged(url, **params):
    page = 1
    while True:
        batch = api_get(url, per_page=100, page=page, **params)
        if not batch:
            return
        yield from batch
        if len(batch) < 100:
            return
        page += 1


def load_mr(number):
    return api_get(f"{BASE}/merge_requests/{number}")


# ── git plumbing ──────────────────────────────────────────────────────────────

class GitError(RuntimeError):
    pass


REPO_DIR = None

GIT_ENV = {
    **os.environ,
    "GIT_AUTHOR_NAME":     "conflict-check",
    "GIT_AUTHOR_EMAIL":    "conflict-check@invalid",
    "GIT_COMMITTER_NAME":  "conflict-check",
    "GIT_COMMITTER_EMAIL": "conflict-check@invalid",
    "GIT_AUTHOR_DATE":     "@0 +0000",
    "GIT_COMMITTER_DATE":  "@0 +0000",
    "GIT_TERMINAL_PROMPT": "0",
}


def git(*args):
    """Run git in the scratch repo. Never logs argv: it can carry the token."""
    proc = subprocess.run(["git", "-C", REPO_DIR, *args],
                          capture_output=True, env=GIT_ENV)
    if proc.returncode != 0:
        raise GitError(f"git {args[0]} failed ({proc.returncode}): "
                       f"{proc.stderr.decode('utf-8', 'replace').strip()[:800]}")
    return proc.stdout.decode("utf-8", "replace")


OID_RE = re.compile(r"^[0-9a-f]{40}$")


def merge_tree(ours, theirs):
    """merge-tree exits 1 both for a conflicted merge and for a bad argument,
    so the exit code alone cannot be trusted; the tree id on stdout is what
    distinguishes them. `ours` and `theirs` must already be object ids.
    """
    args = ["-c", "merge.renameLimit=0", "-c", "diff.renameLimit=0",
            "merge-tree", "--write-tree", "--name-only", "-z", ours, theirs]

    proc = subprocess.run(["git", "-C", REPO_DIR, *args],
                          capture_output=True, env=GIT_ENV)
    if proc.returncode not in (0, 1):
        raise GitError(f"merge-tree failed ({proc.returncode}): "
                       f"{proc.stderr.decode('utf-8', 'replace').strip()[:800]}")

    fields = proc.stdout.decode("utf-8", "replace").split("\0")
    if not fields or not OID_RE.match(fields[0]):
        raise GitError("merge-tree produced no tree id: "
                       f"{proc.stderr.decode('utf-8', 'replace').strip()[:800]}")

    tree, conflicts = fields[0], []
    for field in fields[1:]:
        if field == "":
            break
        if field not in conflicts:
            conflicts.append(field)
    return tree, conflicts


def pr_changes(base_oid, source_oid):
    """Returns (paths touched, {old: new} renames).

    Without the renames, a conflict already present under the old path looks
    new under the renamed one.
    """
    merge_base = git("merge-base", base_oid, source_oid).strip()
    fields = git("diff", "-M", "--name-status", "-z", merge_base,
                 source_oid).split("\0")
    touched, renames = set(), {}
    i = 0
    while i < len(fields) and fields[i]:
        if fields[i][0] in ("R", "C"):
            old, new = fields[i + 1], fields[i + 2]
            renames[old] = new
            touched.update((old, new))
            i += 3
        else:
            touched.add(fields[i + 1])
            i += 2
    return touched, renames


def sim(ours, theirs):
    """Returns (commit id, conflicted paths).

    Real parents let merge-base resolve normally on the next hop.
    """
    tree, conflicts = merge_tree(ours, theirs)
    commit = git("commit-tree", tree, "-p", ours, "-p", theirs,
                 "-m", "conflict-check").strip()
    return commit, conflicts


# ── repository setup ──────────────────────────────────────────────────────────

def clone_url():
    server = SERVER or API.split("/api/")[0]
    hostname = server.split("://", 1)[-1]
    path = PROJ_PATH or str(PROJECT)
    # oauth2 prefix works for both PATs and project access tokens.
    # CI_JOB_TOKEN uses gitlab-ci-token prefix for clone operations.
    if GIT_TOK != TOKEN:
        return f"https://gitlab-ci-token:{GIT_TOK}@{hostname}/{path}.git"
    return f"https://oauth2:{TOKEN}@{hostname}/{path}.git"


def setup_repo(branches, mr_iid):
    """refs/merge-requests/N/head is GitLab's equivalent of refs/pull/N/head."""
    global REPO_DIR
    REPO_DIR = tempfile.mkdtemp(prefix="conflict-check-")

    subprocess.run(["git", "init", "--bare", "-q", REPO_DIR], check=True, env=GIT_ENV)
    git("remote", "add", "origin", clone_url())
    git("config", "extensions.partialClone", "origin")
    git("config", "remote.origin.promisor", "true")
    git("config", "remote.origin.partialclonefilter", CLONE_FILTER)
    git("config", "gc.auto", "0")

    refspecs = [f"+refs/heads/{b}:refs/cc/branch/{slug(b)}" for b in branches]
    refspecs.append(f"+refs/merge-requests/{mr_iid}/head:refs/cc/mr/{mr_iid}")
    print(f"Fetching {len(refspecs)} refs with --filter={CLONE_FILTER} ...", flush=True)
    git("fetch", "--no-tags", f"--filter={CLONE_FILTER}", "origin", *refspecs)


def resolve_branch(branch):
    return git("rev-parse", "--verify",
               f"refs/cc/branch/{slug(branch)}^{{commit}}").strip()


def resolve_mr(number):
    return git("rev-parse", "--verify", f"refs/cc/mr/{number}^{{commit}}").strip()


# ── the cascade ───────────────────────────────────────────────────────────────

def cascade(start, chain):
    """Returns [(branch, conflicted paths)], one entry per hop.

    A conflicted hop does not stop the walk: merge-tree still writes a
    conflict-marked tree, and later hops need it to keep going.
    """
    cur, hops = start, []
    for index, branch in enumerate(chain):
        cur, conflicts = sim(cur, resolve_branch(branch))
        state = f"{len(conflicts)} conflicted path(s)" if conflicts else "clean"
        print(f"  hop {index + 1} {branch}: {state}", flush=True)
        hops.append((branch, conflicts))
    return hops


# ── reporting ─────────────────────────────────────────────────────────────────

def notes_url(number):
    return f"{BASE}/merge_requests/{number}/notes"


def post_status(sha, state, description):
    """GitLab commit status. Maps GitHub states to GitLab states."""
    gitlab_state = {"success": "success", "failure": "failed",
                    "pending": "pending", "error":   "failed"}.get(state, state)
    requests.post(f"{BASE}/statuses/{sha}", headers=HEADERS, timeout=30, json={
        "state":       gitlab_state,
        "name":        STATUS_CTX,
        "description": description[:255],
    })


def delete_previous_comments(number):
    for note in list(api_paged(notes_url(number))):
        if note.get("system"):
            continue
        body = note.get("body", "")
        if MARKER in body or LEGACY_MARKER in body:
            requests.delete(f"{notes_url(number)}/{note['id']}",
                            headers=HEADERS, timeout=30)


def add_label(number):
    requests.put(f"{BASE}/merge_requests/{number}", headers=HEADERS, timeout=30,
                 json={"add_labels": BLOCK_LABEL})


def remove_label(number):
    requests.put(f"{BASE}/merge_requests/{number}", headers=HEADERS, timeout=30,
                 json={"remove_labels": BLOCK_LABEL})


def file_list(paths):
    shown = "\n".join(f"- `{p}`" for p in sorted(paths)[:MAX_LISTED_FILES])
    if len(paths) > MAX_LISTED_FILES:
        shown += f"\n- _... and {len(paths) - MAX_LISTED_FILES} more_"
    return shown


def blocked_body(source, target, branch, paths, ticket, attributed=True):
    name = f"upmerge/{ticket}-on-{slug(branch)}"
    lead = (
        f"These conflicts are new. They do not exist between `{target}` and "
        f"`{branch}` today, so this change is what introduces them. Conflicts "
        f"that were already there are not listed."
        if attributed else
        f"These files already conflict between `{target}` and `{branch}`, "
        f"before this MR is involved at all. This MR changes the same files, "
        f"so there is no way to tell automatically whether it makes things "
        f"worse. It is still worth resolving here: you know these files right "
        f"now, and whoever runs the forward merge later will not."
    )
    return (
        f"{MARKER}\n"
        f"## This change will not forward-merge into `{branch}`\n\n"
        f"Fixes landing in `{target}` are merged forward through the release "
        f"branches. This one stops at **`{branch}`**.\n\n"
        f"{lead}\n\n"
        f"**Conflicted files ({len(paths)}):**\n\n"
        f"{file_list(paths)}\n\n"
        f"---\n\n"
        f"### How to fix it\n\n"
        f"Merge your branch into `{branch}` yourself and resolve the conflicts "
        f"there:\n\n"
        f"```bash\n"
        f"git fetch\n"
        f"git checkout -b {name} origin/{branch}\n"
        f"git merge origin/{source}\n"
        f"# resolve the conflicts, then\n"
        f"git add .\n"
        f"git commit\n"
        f"git push origin {name}\n"
        f"```\n"
        f"Open an MR from `{name}` into `{branch}` and merge it. Once that is "
        f"done, re-run this check from the pipelines list — no need to "
        f"push an empty commit here.\n\n"
        f"If a branch further down the chain also conflicts, build that "
        f"resolution on top of `{name}` rather than starting again from "
        f"`{source}`.\n\n"
        f"[More about forward-merge conflicts]"
        f"(https://chapsvisiondev.atlassian.net/wiki/spaces/SNQARND/pages/"
        f"1128202316/Resolving+a+Forward-Merge+Conflict+Block)\n\n"
        f"> A green result means git can merge the files on its own. It does "
        f"not mean the merged code builds."
    )


def block(number, sha, title, body, short, state="failure"):
    delete_previous_comments(number)
    requests.post(notes_url(number), headers=HEADERS, json={"body": body},
                  timeout=30)
    add_label(number)
    post_status(sha, state, short)
    print(f"BLOCKED ({state}): {title}")


def clear(number, sha, short):
    delete_previous_comments(number)
    remove_label(number)
    post_status(sha, "success", short)
    print(short)


# ── checking one merge request ────────────────────────────────────────────────

def check_mr(mr_number):
    mr       = load_mr(mr_number)
    head_sha = mr["sha"]
    source   = mr["source_branch"]
    target   = mr["target_branch"]

    if mr.get("draft", False):
        print("Draft MR, skipping conflict check.")
        post_status(head_sha, "success", "Not checked while this MR is a draft")
        return 0

    if mr["state"] != "opened":
        print("MR is not open, nothing to check.")
        return 0

    ticket_match = re.search(r"([a-z]{2,6}-[0-9]+)\s+#done", mr.get("title") or "",
                             re.IGNORECASE)
    ticket = ticket_match.group(1).upper() if ticket_match else None

    # Global state, unlike this script: a branch created after the one under
    # test still has to be checked, so the chain is read from one place.
    # Fall back to the source branch so this can be tested before develop has the file.
    cfg_path = urllib.parse.quote(".gitlab/check-config.yml", safe="")
    cfg_url = f"{BASE}/repository/files/{cfg_path}"
    try:
        cfg = api_get(cfg_url, ref="develop")
    except requests.HTTPError as e:
        if e.response is not None and e.response.status_code == 404:
            print("check-config.yml not found on develop, falling back to source branch.")
            cfg = api_get(cfg_url, ref=source)
        else:
            raise
    chain_cfg = yaml.safe_load(base64.b64decode(cfg["content"]).decode())
    targets = chain_cfg.get("conflicts", {}).get("targets", {})

    if target not in targets:
        if any(target in (t or {}).get("downstream", []) for t in targets.values()):
            block(mr_number, head_sha, "chain is misconfigured",
                  f"{MARKER}\n## Forward-merge chain is misconfigured\n\n"
                  f"`{target}` is listed in the downstream chain of other "
                  f"branches but has no entry of its own in "
                  f"`.gitlab/check-config.yml`, so the forward merges from this "
                  f"MR cannot be checked.\n\nThis needs a fix to the "
                  f"configuration, not to this MR.",
                  "Blocked: no chain configured for this branch")
            return 1
        clear(mr_number, head_sha,
              f"Not checked: {target} is not forward-merged anywhere")
        return 0

    downstream = targets[target].get("downstream", [])
    if not downstream:
        clear(mr_number, head_sha,
              f"Not checked: nothing is downstream of {target}")
        return 0

    setup_repo([target, *downstream], mr_number)

    target_oid = resolve_branch(target)
    source_oid = resolve_mr(mr_number)

    # refs/merge-requests/N/head is replicated asynchronously and can lag the
    # head the verdict gets published on.
    if source_oid != head_sha:
        git("fetch", "--no-tags", f"--filter={CLONE_FILTER}", "origin",
            f"+refs/merge-requests/{mr_number}/head:refs/cc/mr/{mr_number}")
        source_oid = resolve_mr(mr_number)
    if source_oid != head_sha:
        raise GitError(
            f"refs/merge-requests/{mr_number}/head is {source_oid[:12]} but the "
            f"MR head is {head_sha[:12]}; refusing to publish a verdict "
            f"for code that was not the one analysed")

    merged, self_conflicts = sim(target_oid, source_oid)
    if self_conflicts:
        block(
            mr_number, head_sha, "conflicts with its own base",
            f"{MARKER}\n## This MR conflicts with its own base branch\n\n"
            f"`{source}` does not merge cleanly into `{target}`. Resolve that "
            f"first; the forward-merge chain cannot be evaluated until it "
            f"is.\n\n{file_list(self_conflicts)}",
            f"Blocked: does not merge into {target}",
        )
        return 1

    print("Pass 1 (with MR):", flush=True)
    with_mr = cascade(merged, downstream)

    if not any(conflicts for _, conflicts in with_mr):
        clear(mr_number, head_sha, "Merges forward cleanly")
        return 0

    print("Pass 2 (baseline, without MR):", flush=True)
    baseline = cascade(target_oid, downstream)

    touched, renames = pr_changes(target_oid, source_oid)

    for (branch, mine), (_, theirs) in zip(with_mr, baseline):
        if not mine:
            continue
        already = {renames.get(p, p) for p in theirs}
        blame  = [p for p in mine if p not in already]
        # File names cannot tell a new conflict from an old one, so dismiss a
        # file conflicting in both passes only if the MR leaves it alone.
        shared = [p for p in mine if p in already and p in touched]
        if not blame and not shared:
            continue

        paths = blame or shared
        block(
            mr_number, head_sha, f"conflict at {branch}",
            blocked_body(source, target, branch, paths,
                         ticket or "YOUR-TICKET", attributed=bool(blame)),
            (f"Blocked: {len(blame)} new conflict(s) at {branch}" if blame else
             f"Blocked: {len(shared)} conflict(s) at {branch} in files you changed"),
        )
        return 1

    pre_existing = ", ".join(b for b, c in with_mr if c)
    clear(mr_number, head_sha,
          f"Clean: conflicts at {pre_existing} are not from this MR"[:255])
    return 0


def main():
    global REPO_DIR
    try:
        return check_mr(ENTRY_MR)
    except (GitError, subprocess.CalledProcessError,
            requests.RequestException) as exc:
        print(f"conflict check could not complete: {exc}")
        try:
            post_status(load_mr(ENTRY_MR)["sha"], "error",
                        "Check could not run -- see the pipeline log")
        except requests.RequestException:
            pass
        return 2
    finally:
        if REPO_DIR:
            shutil.rmtree(REPO_DIR, ignore_errors=True)
            REPO_DIR = None


if __name__ == "__main__":
    sys.exit(main())
