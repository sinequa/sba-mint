'use client';

import { useMemo, useState } from 'react';

/**
 * Live playground for the `filter` builder documented in `search/filters.mdx`.
 *
 * The `filter` object below is a faithful, dependency-free re-implementation of
 * `@sinequa/atomic`'s `src/helpers/filters.ts`. A documentation site is a static
 * export and does not depend on the library, so the pure builder logic is inlined
 * rather than imported. Keep the two in sync when the helper gains an operator —
 * the shapes produced here have to match the real ones, or the playground teaches
 * a filter the backend will reject.
 *
 * Deliberately styled only through Fumadocs design tokens (`fd-*`), like every
 * other component in this folder: the same file is mounted by more than one site,
 * and each one defines its own palette.
 */
type FilterValue = string | number | boolean;

/** What a combinator accepts: a filter, or any falsy value it should drop. */
type MaybeFilter = unknown;

function compact(filters: MaybeFilter[]) {
  return filters.filter(Boolean);
}

/** Builds an `and`/`or` node, collapsing the 0- and 1-operand cases. */
function combine(operator: 'and' | 'or', filters: MaybeFilter[]) {
  const list = compact(filters);
  if (list.length === 0) return undefined;
  if (list.length === 1) return list[0];
  return { operator, filters: list };
}

const filter = {
  eq: (field: string, value: FilterValue) => ({ field, operator: 'eq', value }),
  neq: (field: string, value: FilterValue) => ({ field, operator: 'neq', value }),
  gt: (field: string, value: FilterValue) => ({ field, operator: 'gt', value }),
  gte: (field: string, value: FilterValue) => ({ field, operator: 'gte', value }),
  lt: (field: string, value: FilterValue) => ({ field, operator: 'lt', value }),
  lte: (field: string, value: FilterValue) => ({ field, operator: 'lte', value }),
  like: (field: string, value: string) => ({ field, operator: 'like', value }),
  contains: (field: string, value: string) => ({ field, operator: 'contains', value }),
  regex: (field: string, value: string) => ({ field, operator: 'regex', value }),
  isNull: (field: string) => ({ field, operator: 'null' }),
  isNotNull: (field: string) => ({ field, operator: 'notnull' }),
  in: (field: string, values: string[]) => ({ field, operator: 'in', values }),
  between: (field: string, start: string | number, end: string | number) => ({
    field,
    operator: 'between',
    start,
    end,
  }),

  /**
   * A distribution bucket's expression, turned into comparisons.
   *
   * The display part is backtick-quoted and may itself contain colons and
   * brackets, so the pattern anchors on the comparison characters rather than on
   * the separator — same reasoning as in the library.
   */
  distribution: (field: string, expression: unknown) => {
    if (typeof expression !== 'string') return undefined;

    const comparisons = expression.match(/.*:\(?([><=\d\-.AND\s]+)\)?/)?.[1];
    if (!comparisons) return undefined;

    const leaves = comparisons
      .split(' AND ')
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const value = part.substring(part.search(/\s/) + 1).trim();
        // Buckets are half-open: a lower bound is inclusive, an upper bound is not.
        return part.startsWith('>=')
          ? filter.gte(field, value)
          : part.startsWith('>')
            ? filter.gt(field, value)
            : part.startsWith('<=')
              ? filter.lte(field, value)
              : filter.lt(field, value);
      });

    return combine('and', leaves);
  },

  and: (...filters: MaybeFilter[]) => combine('and', filters),
  or: (...filters: MaybeFilter[]) => combine('or', filters),
  not: (...filters: MaybeFilter[]) => {
    const list = compact(filters);
    return list.length ? { operator: 'not', filters: list } : undefined;
  },
};

type Example = { label: string; code: string };

const EXAMPLES: Example[] = [
  {
    label: 'One leaf',
    code: `filter.eq('authors', 'alice')`,
  },
  {
    label: 'in vs or',
    code: `// Prefer \`in\` for OR within a single field:
filter.in('authors', ['alice', 'fred'])`,
  },
  {
    label: 'AND with a nested OR',
    code: `filter.and(
  filter.gt('size', 1000),
  filter.or(
    filter.eq('treepath', '/HR/*'),
    filter.eq('authors', 'alice'),
  ),
)`,
  },
  {
    label: 'Conditional composition',
    code: `// Falsy operands are dropped — no \`if\` needed.
const language = 'en';
const onlyRecent = false;
const formats = ['pdf', 'doc'];

return filter.and(
  language && filter.eq('language', language),
  onlyRecent && filter.gte('modified', '2024-01-01'),
  formats?.length && filter.in('docformat', formats),
);`,
  },
  {
    label: 'Collapses to undefined',
    code: `// No effective operand collapses to \`undefined\`,
// which is exactly an absent \`query.filters\`.
filter.and(false, null, undefined)`,
  },
  {
    label: 'A date bucket',
    code: `// A distribution item's \`value\` is an expression the server built.
// Passing it to filter.eq earns a 500 — "Field type error".
return filter.distribution(
  'modified',
  'modified\`Since yesterday\`:>= 2026-08-02',
);`,
  },
  {
    label: 'A size bucket',
    code: `// Half-open on purpose: >= lower bound, < upper bound.
return filter.distribution(
  'size',
  'size\`1 to 10 MB\`:(>= 1048576 AND < 10485760)',
);`,
  },
];

/** Stable stringify that renders a top-level `undefined` explicitly. */
function render(value: unknown): string {
  if (value === undefined) return 'undefined';
  return JSON.stringify(value, null, 2);
}

function evaluate(code: string): { ok: true; value: unknown } | { ok: false; error: string } {
  const hasReturn = /\breturn\b/.test(code);
  const body = hasReturn ? code : `return (\n${code}\n)`;

  try {
    const fn = new Function('filter', `'use strict';\n${body}`);
    return { ok: true, value: fn(filter) };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}

export function FilterPlayground() {
  const [code, setCode] = useState<string>(EXAMPLES[2].code);
  const result = useMemo(() => evaluate(code), [code]);

  return (
    <div className="not-prose my-6 rounded-xl border border-fd-border bg-fd-card text-fd-card-foreground">
      <div className="flex flex-wrap items-center gap-2 border-b border-fd-border px-4 py-2.5">
        <span className="mr-1 text-sm font-medium text-fd-muted-foreground">Examples</span>
        {EXAMPLES.map((example) => (
          <button
            key={example.label}
            type="button"
            onClick={() => setCode(example.code)}
            className="rounded-md border border-fd-border bg-fd-secondary px-2.5 py-1 text-xs font-medium text-fd-secondary-foreground transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
          >
            {example.label}
          </button>
        ))}
      </div>

      <div className="grid gap-px bg-fd-border md:grid-cols-2">
        <div className="bg-fd-card">
          <label
            htmlFor="filter-playground-code"
            className="block px-4 pt-3 text-xs font-semibold uppercase tracking-wide text-fd-muted-foreground"
          >
            Code
          </label>
          <textarea
            id="filter-playground-code"
            spellCheck={false}
            value={code}
            onChange={(event) => setCode(event.target.value)}
            rows={14}
            className="w-full resize-y border-0 bg-transparent px-4 py-3 font-mono text-[13px] leading-relaxed text-fd-foreground outline-none"
          />
        </div>

        <div className="bg-fd-card">
          <span className="block px-4 pt-3 text-xs font-semibold uppercase tracking-wide text-fd-muted-foreground">
            The Filter object
          </span>
          <pre className="overflow-auto px-4 py-3 font-mono text-[13px] leading-relaxed">
            {result.ok ? (
              <code className="text-fd-foreground">{render(result.value)}</code>
            ) : (
              <code className="text-red-500 dark:text-red-400">⚠ {result.error}</code>
            )}
          </pre>
        </div>
      </div>

      <p className="border-t border-fd-border px-4 py-2 text-xs text-fd-muted-foreground">
        The <code className="font-mono">filter</code> builder is in scope. The last expression is
        shown; for several lines, end with <code className="font-mono">return …</code>. Everything
        runs in your browser — no network call, and nothing is sent anywhere.
      </p>
    </div>
  );
}
