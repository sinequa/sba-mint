---
title: "Guide développeur — Changesets"
---

# Guide développeur — Changesets

Ce dépôt utilise [Changesets](https://github.com/changesets/changesets) pour automatiser la gestion des versions, du changelog, de la publication et des tags Git de la librairie `@sinequa/atomic`.

> **Règle d'or** : on ne modifie **plus jamais** le champ `version` du `package.json` à la main. Chaque PR qui touche la lib déclare son intention de release via un fichier *changeset*.

## Vue d'ensemble

Deux rôles :

- **Développeur** (sur chaque feature) → écrit un *changeset* dans sa PR. C'est tout.
- **Releaser** (périodiquement, ex. 1×/semaine) → merge la PR de release, puis publie en local.

---

## A. Cycle quotidien (développeur)

### Étape 1 — Développer la feature normalement

```bash
git checkout -b feat/web-api-new-endpoint
# ... code, tests ...
```

### Étape 2 — Créer un changeset

Une fois la modif prête (avant de finaliser la PR) :

```bash
npm run changeset
```

Comme le dépôt ne contient qu'un seul package (`@sinequa/atomic`), l'outil demande directement :

**Q1 — Type de bump** :

```
🦋  Which packages should have a major bump? …   (Entrée pour passer)
🦋  Which packages should have a minor bump? → @sinequa/atomic
🦋  (le reste sera patch)
```

**Q2 — Résumé** (destiné aux **consommateurs** de la lib, pas un message de commit) :

```
🦋  Summary › Ajout d'un helper `parseSelection` à web-api
```

Résultat : un fichier généré dans `.changeset/`, ex. `.changeset/tricky-lions-sleep.md` :

```md
---
"@sinequa/atomic": minor
---

Ajout d'un helper `parseSelection` à web-api
```

> Le fichier peut aussi être écrit **à la main** (même format). Une PR peut contenir **plusieurs changesets** si elle regroupe plusieurs changements distincts.

### Étape 3 — Choisir patch / minor / major (semver)

| Type | Quand | Exemple |
|---|---|---|
| **patch** | correction de bug, rien de nouveau dans l'API | fix d'un parsing de réponse |
| **minor** | ajout rétrocompatible (nouvelle fonction/type exporté) | nouveau helper `parseSelection` |
| **major** | **breaking change** (signature modifiée/supprimée) | renommage d'un export, changement de signature |

### Étape 4 — Commiter le changeset avec la feature

```bash
git add .changeset/tricky-lions-sleep.md
git commit -m "feat(web-api): add parseSelection helper"
git push -u origin feat/web-api-new-endpoint
```

### Étape 5 — Ouvrir la PR vers `develop`

La CI `changeset-check` vérifie qu'un changeset est présent :

- ✅ présent → check vert.
- ❌ absent → check rouge avec le message « Aucun changeset… ».

---

## B. Exception : PR sans release (docs, CI, chore)

Si la PR ne touche **pas** la lib publiable (doc, workflow, config…), aucun changeset n'est nécessaire. Ajouter `#skip-changeset` dans le **titre de la PR** :

```
#skip-changeset docs: update web-api examples
```

(Même logique que le `#noJiraCheck` existant.) Alternative : un changeset vide avec `npx changeset --empty`.

> **GitLab** : si le check a déjà tourné en rouge, ajouter `#skip-changeset` au titre ne le repasse pas au vert tout seul. GitLab ne crée aucun pipeline sur une édition de titre, et un simple *retry* du job réutilise le titre figé à la création du pipeline. Il faut **relancer le pipeline de la MR** (onglet *Pipelines* → « Run pipeline »), ou pousser un nouveau commit.

---

## C. Plusieurs PR fusionnées

Rien de spécial : chaque PR apporte son propre changeset. Ils **s'accumulent** dans `.changeset/`. À chaque push sur `develop`, la CI `release-pr` (re)crée/actualise une MR nommée **« chore: version packages »** qui agrège tout.

Exemple : 3 PR mergées (un minor, deux patch), la PR de release proposera :

```
@sinequa/atomic : 2.1.0 → 2.2.0
```

avec le `CHANGELOG.md` déjà écrit.

---

## D. Publier une release (releaser, périodique)

### Étape 1 — Merger la PR « chore: version packages »

Elle contient : version bumpée + `CHANGELOG.md` + suppression des changesets consommés. Exemple de `CHANGELOG.md` généré :

```md
# @sinequa/atomic

## 2.2.0

### Minor Changes

- Ajout d'un helper `parseSelection` à web-api
```

### Étape 2 — Publier en local

```bash
git checkout develop
git pull
npm ci
npm run release
```

`npm run release` fait, après confirmation :

1. build la lib (`npm run build` → `dist/`) ;
2. `npm publish` sur **npmjs** + **Verdaccio** (saute si la version existe déjà) ;
3. crée et pousse le **tag Git** `vX.Y.Z` (ex. `v2.2.0`).

> Prérequis : être authentifié sur les deux registres dans le `~/.npmrc`.

---

## E. Préversions (dev builds)

Pour publier une préversion sans release stable :

```bash
npm run pre-release
```

→ calcule `x.x.x-dev.N` depuis la dernière version Verdaccio, publie sous le tag npm `dev`, **sans tag Git**. Ex. `2.1.0-dev.3`.

Installation d'une préversion côté consommateur :

```bash
npm i @sinequa/atomic@dev
```

---

## Aide-mémoire des commandes

```bash
npm run changeset          # créer un changeset (dans chaque PR touchant la lib)
npm run changeset:status   # voir ce qui sera releasé
npm run changeset:version  # (CI surtout) appliquer le bump + générer le CHANGELOG
npm run release            # (releaser) build + publish npmjs+Verdaccio + tag
npm run pre-release        # préversion -dev.N
```

**Règle d'or** : une PR qui modifie `@sinequa/atomic` = **un changeset** (ou `#skip-changeset` dans le titre si vraiment aucune release n'est nécessaire).
