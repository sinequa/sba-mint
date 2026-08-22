# Constats relevés en écrivant la documentation

Écrire une documentation complète est un lecteur plus dur qu'un consommateur : elle ne peut pas sauter
le passage embarrassant. Ce fichier tient les défauts trouvés en chemin.

Il vit **hors de `docs/`** : ce n'est pas du contenu publié. Chaque constat finit dans un des trois
états, et lequel est dit ici :

- **Corrigé** dans le code ou la librairie. Une documentation qui décrit un défaut qu'elle pouvait
  corriger documente une décision de ne pas le faire.
- **Publié en piège**, dans la section *Pitfalls* de la page où le lecteur le rencontre. Le cas courant.
- **Laissé**, avec la raison.

Ce qu'il ne faut pas en faire : une page publiée qui les rassemble. Quatre verdicts différents sous une
même étiquette ne sont pas de l'honnêteté, c'est de la confusion — et une liste de quarante noms se lit
comme « quarante choses sont cassées ».

---

## 1. `FlagGermanIconComponent` n'existe pas

**Trouvé par** `docs-site/scripts/check-imports.mjs`, premier lancement.

**Symptôme observable** — un lecteur qui suit `how-to/localisation/localization.mdx` pour ajouter
l'allemand obtient une erreur de compilation :
`Module '"@sinequa/ui"' has no exported member 'FlagGermanIconComponent'`.

**Cause** — `@sinequa/ui@2.0.0-next.17` n'exporte que deux composants de drapeau,
`FlagEnglishIconComponent` et `FlagFrenchIconComponent`. La page en importe un troisième, et un
`<Callout>` insiste : « `FlagGermanIconComponent` must be imported from `@sinequa/ui` ». Le guide de
référence pour ajouter une locale est donc infaisable tel quel — pour l'allemand comme pour toute
troisième langue.

**État** — à trancher entre deux voies, et elles ne s'excluent pas :

- **Publier en piège** dans `customize/translations.mdx`, et surtout **enseigner la bonne forme** :
  l'entrée est typée `icon: Type<unknown>`, donc n'importe quel composant convient. La page doit montrer
  comment fournir son propre composant d'icône, ce qui est la réponse générale et ne dépend pas de ce que
  la librairie a livré. C'est le contenu que la page aurait dû avoir de toute façon.
- **Remonter à `@sinequa/ui`** : livrer deux drapeaux rend le motif documenté inutilisable au-delà du
  français et de l'anglais. Une correction dans la librairie est préférable, mais elle ne dispense pas de
  la première voie — la documentation ne peut pas attendre une publication.

---

## 2. Six admonitions `:::` rendues en texte brut sur le site publié

**Trouvé par** lecture des sources, confirmé par `docs-site/scripts/check-content.mjs` (8 lignes).

**Symptôme observable** — sur `/mint/configurations/customization/routes`, les caractères `:::tip`,
`:::warning` et `:::note` s'affichent littéralement dans la page.

**Cause** — le contenu de Mint est recopié **verbatim** par `sync-docs.mjs` (`transform: false`) ; seules
les librairies passent par `convertAdmonitions`. Ces six blocs, restés en syntaxe Docusaurus, n'ont donc
jamais été convertis, et rien ne le signalait.

**État** — **corrigé par la structure** : `check-content.mjs` échoue désormais dessus, et la page qui les
porte disparaît avec la réécriture. Le contrôle reste, lui, parce que la cause — la recopie verbatim —
reste.

---

## 3. Les liens `<Card href>` n'étaient jamais résolus

**Symptôme observable** — une carte « What's next » avec un `href` relatif mène à un 404 ; l'URL visée
est celle de la page courante avec le href accolé (`/mint/core/state/errors.mdx`).

**Cause** — `lib/remark-doc-links.ts` ne visitait que les nœuds `link` du mdast. Un `href` porté par un
composant JSX n'en est pas un. Et `postbuild.mjs` ne le voyait pas non plus : son contrôle de liens
ignorait tout href ne commençant pas par `/`. Contenu valide, build vert, 404 pour le lecteur.

**Conséquence visible dans les sources** — l'unique page de Mint qui utilisait des `<Card>`
(`how-to/authentication/index.mdx`) avait ses href écrits en root-absolu. C'était le contournement, sans
que personne l'ait noté comme tel.

**État** — **corrigé** : `remarkDocLinks` visite désormais les nœuds `mdxJsxFlowElement` /
`mdxJsxTextElement`, et `postbuild.mjs` échoue sur tout href relatif ayant survécu jusqu'à la sortie.

---

## 4. Des fragments présentés comme des fichiers complets

**Trouvé par** `docs-site/scripts/check-types.mjs`, premier lancement : **54 erreurs sur 46 fichiers,
dans 40 groupes d'exemples**.

**Symptôme observable** — un lecteur copie un bloc de code dans le fichier que son en-tête désigne, et
obtient une erreur de syntaxe. Exemple, `configurations/custom-reuse-strategy.mdx:81` :

````
```typescript title="src/app/routes.ts"
{
  path: 'assistant',
  ...
}
```
````

Un littéral objet nu au premier niveau n'est pas du TypeScript valide. La fence annonce pourtant un
chemin réel, ce qui est une promesse : « voici le contenu de ce fichier ».

**Cause** — aucun outil ne compilait les exemples. Ni le build du site — qui colore le code sans le
comprendre — ni celui de Mint, qui ne voit pas `docs/`.

**État** — **résolu par la structure**, et c'est le seul des constats dont la réponse soit un outil
plutôt qu'une correction. Les 40 groupes fautifs disparaissent avec les pages. Ce qui reste est la
règle, désormais tenue par un compilateur : une fence porte soit un fichier complet et compilable, soit
la marque `partial` qui dit au lecteur — et au vérificateur — qu'elle illustre sans se prétendre
copiable.

---

## 5. 18 marqueurs de mise en évidence inertes

**Trouvé par** `docs-site/scripts/check-content.mjs`.

**Symptôme observable** — dans un bloc de code, la ligne `// highlight-next-line` s'affiche telle
quelle, en commentaire, sans que rien ne soit mis en évidence. Elle se lit comme une consigne adressée
au lecteur.

**Cause** — c'est la syntaxe de Docusaurus. Shiki, que Fumadocs utilise, attend `// [!code highlight]`,
`// [!code ++]`, `// [!code --]`. Répartition : 5 `add-start`, 5 `add-end`, 3 `highlight-start`,
3 `highlight-end`, 2 `highlight-next-line`. Le build ne peut rien y voir — un commentaire est valide
dans tous les langages.

**État** — **résolu par la structure** : `check-content.mjs` échoue dessus, et les pages qui les portent
disparaissent avec la réécriture.

---

## 6. `docs/index.mdx` décrit une arborescence que la branche n'a plus

**Symptôme observable** — la page d'accueil décrit `📁 app` avec quatre pages (Home, Search, Widgets,
Assistant). Sur `develop` le dossier est `src/app2`, et les routes sont sept, dont `chat` et `sitemap`
qui n'y figurent pas.

**Cause** — dérive ordinaire : la documentation n'a pas suivi le renommage ni les pages ajoutées.

**État** — **résolu par la réécriture** : la page est réécrite depuis la source, jamais depuis la prose
existante.

---

## 7. La page de theming documente des fichiers mis au rebut

**Trouvé par** la cartographie de la surface (étape 1 de la réécriture).

**Symptôme observable** — un lecteur qui suit `configurations/css-variables.mdx` cherche
`src/themes/chapsvision.css` et `src/theme.css`. Aucun des deux n'existe : `theme.css` est dans
`src/trash/`, et `src/themes/` n'a jamais de contenu sur cette branche. La page les cite 9 fois et
décrit sur 294 lignes un modèle à 4 couches — palette, tokens sémantiques, mapping Tailwind — qui
n'est plus celui du code.

**Cause** — la migration vers les tokens galactik. Le theming réel vit dans `src/styles/` :
`galactik-tokens.css` (447 lignes), `galactik-tokens-dark.css` (181), `agent-theme.css` et
`sonner-tokens.css`, tous importés par `src/styles.css` dans un ordre de couches déclaré.

**État** — **résolu par la réécriture**, mais c'est le constat qui coûte le plus cher au lecteur des
sept : les autres pages sont imprécises, celle-ci envoie éditer un fichier absent. Le contenu part
dans `customize/branding.mdx` (la tâche) et `reference/css-tokens.mdx` (les feuilles réelles), écrits
depuis `src/styles/`.

---

## 8. Six « fichiers » JSON qui sont un seul objet

**Trouvé par** la cartographie, en confrontant `configurations/customization/custom-json-files.mdx`
au type réellement lu.

**Symptôme observable** — la page annonce six fichiers de configuration (`routes`, `filters`,
`sources`, `general`, `assistants`, `features`), et n'en mentionne aucune des clés que le code lit
vraiment : `autocomplete`, `allowAdvancedFilters`, `documentsUploadSettings`, `tabs`.

**Cause** — deux mécanismes distincts sont confondus. L'application lit **un seul** objet fusionné,
`appStore.customizationJson()`, dont le type `CJsonMint` (dans `@sinequa/atomic-angular`, et nommé
d'après Mint) est la vraie référence de ses clés de premier niveau. À côté, l'administration porte des
JSON **annexes nommés** — `AppCJson = { data, customJSONs: SideCJson[] }` —, chacun avec son `name`,
ses `data` et un indicateur `preLogin`. Ce sont eux, les « fichiers ». `preLogin` n'apparaît nulle
part dans `src/` : c'est du ressort de la librairie, et la documentation actuelle ne le nomme pas.

**État** — **résolu par la réécriture**, avec une conséquence sur le plan : la page de référence
s'appelle `customization-json` et non `admin-json-files`, elle est dérivée de `CJsonMint`, et les JSON
annexes y sont un mécanisme à part plutôt qu'une ligne d'une liste.

---

## 9. Un diagramme de séquence illisible

**Trouvé par** `docs-site/scripts/check-content.mjs`, dès sa réintroduction.

**Symptôme observable** — sur `/mint/how-to/authentication/flow`, la note du diagramme de séquence se
dessine par-dessus les flèches : deux lignes de texte superposées au tracé.

**Cause** — un `<br/>` dans un `Note over` de `sequenceDiagram`. Mesure sur beautiful-mermaid 1.1.3 :
un diagramme de séquence fait 240 px de haut avec des messages d'une ligne comme de trois, et une note
175 px dans les deux cas. La mise en page alloue une ligne, les suivantes débordent sur le tracé. Les
flowcharts grandissent, eux (202 puis 269 px), donc `<br/>` y est parfaitement valide.

**État** — **corrigé** : la note tient sur une ligne. Le contrôle reste, et c'est la seule violation des
103 diagrammes des trois modules — ce qui est aussi une bonne nouvelle sur l'état du corpus.

---

## 10. `tabs.<nom>.filters` est typé mais lu par personne

**Trouvé par** la rédaction de `search/filters-and-facets.mdx`, en vérifiant une affirmation plutôt
qu'en la déduisant du type.

**Symptôme observable** — on déclare `"tabs": { "documents": { "filters": ["Treepath"] } }` dans le
JSON de customisation et rien ne change : tous les onglets continuent d'afficher les mêmes facettes.
Aucune erreur, aucun avertissement.

**Cause** — `CJsonMint` (dans `@sinequa/atomic-angular`) déclare `tabs?: Record<string, { filters:
string[]; … }>`, mais **aucun code ne lit ce tableau**. Cherché dans `@sinequa/atomic`, dans les deux
bundles de `@sinequa/atomic-angular` et dans `src/` : rien. Les seules occurrences voisines sont un
`Array.prototype.filter` de construction de routes et le drapeau `features.persistFiltersAcrossTabs`,
qui concerne la *sélection* de l'utilisateur et non le jeu de facettes offert.

**Pourquoi ce n'est pas qu'une nuance** — les fichiers JSON de customisation sont censés être
entièrement typés, `CJsonMint` faisant référence pour leur forme. L'écart est donc entre le type et
le code, pas entre le code et une documentation absente : la forme promet une fonctionnalité que le
code n'a jamais eue. Elle a probablement été typée en réponse à une demande qui a été satisfaite
autrement.

**Ce qui existe à la place** — le réglage est côté serveur : `excludedAggregations` sur l'onglet
(`CCTab`), avec `loadAggregationsForSelectedTab` sur `CCQuery.tabSearch` au-dessus. Une facette ne
s'affichant que si son agrégation revient, l'exclure là la retire pour cet onglet. Côté application,
`FiltersBarComponent` accepte aussi `includeFilters` / `excludeFilters`.

**État** — **publié en piège** dans `search/filters-and-facets.mdx`, avec le mécanisme réel à côté,
et **à remonter à `@sinequa/atomic-angular`** : soit le type retire la clé, soit le code l'implémente.
Une clé typée que rien ne lit coûtera à chaque personne qui la découvrira.

---

## 11. Aucun `engines` : rien n'arrête une version de Node non supportée

**Trouvé par** la vérification d'une affirmation de `start/install-and-run.mdx` — où je m'étais
d'ailleurs trompé, en annonçant Node 20 comme supporté.

**Symptôme observable** — sur Node 20, `npm install` ne dit rien, puis le build échoue sur une erreur
qui ne mentionne à aucun moment la version de Node.

**Cause** — `@angular/core@22` déclare `engines: { node: "^22.22.3 || ^24.15.0 || >=26.0.0" }`, mais
le `package.json` de Mint ne déclare **aucun `engines`**. npm n'a donc rien à comparer et n'émet aucun
avertissement, alors que la contrainte existe un niveau plus bas.

**État** — **publié dans la page**, qui donne l'intervalle réel et dit explicitement qu'aucun
garde-fou ne l'applique. Reste ouvert côté dépôt : un `engines` d'une ligne transformerait un échec de
build opaque en un message de npm qui nomme le problème. C'est un changement de code et non de
documentation, donc hors du périmètre de cette réécriture — mais c'est le genre de ligne qui se paie
une fois et rapporte à chaque nouvelle arrivée.

---

## 12. La configuration de build `insight` ne peut pas builder

**Trouvé par** l'audit factuel de `start/connect-a-backend.mdx`, en vérifiant quelles
configurations remplacent le fichier d'environnement.

**Symptôme observable** — `ng build --configuration insight` échoue sur un `fileReplacements` dont la
cible n'existe pas ; `ng serve --configuration insight` échoue sur un `proxyConfig` introuvable.

**Cause** — `angular.json` déclare `build.configurations.insight` (remplaçant `environment.ts` par
`src/environments/environment.insight.ts`) et `serve.configurations.insight` (avec
`proxy.conf.insight.json`). **Aucun des deux fichiers n'existe** dans le dépôt. Vérifié.

**État** — **laissé**, avec la raison : c'est un changement de code, hors du périmètre d'une
réécriture de documentation, et je ne sais pas si `insight` est un chantier en cours ou un résidu.
Les deux issues sont d'une ligne — livrer les fichiers manquants, ou retirer les deux entrées — mais
le choix appartient à qui connaît l'intention. En attendant, la documentation ne mentionne pas cette
configuration : annoncer une cible de build qui ne build pas serait pire que le silence.

---

## 13. `LegacyFilter` : `field` ou `column` ? Les trois sources se contredisent

**Trouvé par** la rédaction de la recette « lier vers une recherche depuis l'extérieur » de
`search/url-state.mdx`, en cherchant à confirmer la forme du paramètre `?f=`.

**Symptôme observable** — un lien construit à la main avec `[{"column":"docformat","values":["pdf"]}]`
mène à une recherche sans filtre appliqué, sans erreur ni avertissement.

**Cause** — trois descriptions de la même chose, et elles divergent :

- le type `LegacyFilter` de `@sinequa/atomic` déclare `field`, et **pas** `column` ;
- `@sinequa/atomic-angular` construit ses filtres hérités avec `field` dans trois endroits
  (`{ name: aggregation.name, field: aggregation?.column, operator: "in" }`) et avec `column` dans un
  quatrième (`{ column: filter.column, values: [item] }`) ;
- le commentaire de `src/composables/url-query-params-sync.ts:102`, dans ce dépôt, donne l'exemple
  `?f=[{"column":"doctype","values":["pdf"]}]`.

Et ces filtres sont envoyés au serveur **tels quels** — le corps posté est `{ app, query,
$auditRecord }`, sans passer par `legacyFilterToFilter` — donc c'est le contrat du serveur qui
tranche, et il n'est pas lisible depuis ce dépôt.

**TRANCHÉ : c'est `field`.** Les sources lisibles d'atomic le disent sans ambiguïté, là où le bundle
minifié ne permettait pas de conclure :

- `C:\dev\atomic\src\utils\query-params.ts:46-58` — le JSDoc de `getUrlParamsFromQueryParams` donne
  la charge encodée, qui décode en `f=[{"field":"type","value":"document"}]`. C'est la fonction qui
  écrit le paramètre.
- `record-card.ts:196`, dans ce dépôt, construit `const filter: LegacyFilter = { field, value }` —
  c'est ce que produit un clic sur une métadonnée, et ça filtre.
- `legacyFilterToFilter` ne lit que `{ operator, field }` : un objet `{ column, values }` en sort
  `undefined`.

**Et il n'y avait pas d'incohérence.** `column` est une propriété de l'**agrégation** — la colonne
qu'une facette compte — jamais d'un filtre ; le `field` d'un filtre *contient* le nom d'une colonne.
Le seul appelant produisant `{ column, values }` est `injectAdvancedFilters()`, un modèle
**purement local** du tiroir de recherche avancée, converti par `getFilter(...)` en
`{ name, field, operator, values }` avant d'atteindre `?f=`. Les deux formes sont de part et d'autre
d'une conversion voulue, et aucune n'est fautive.

**Limite honnête** — le serveur est en .NET et son désérialiseur n'est dans aucun des deux dépôts.
Le verdict repose sur l'unanimité de la sérialisation côté client et sur le fait que cette charge
est celle que Mint envoie aujourd'hui, en filtrant correctement. Rien, nulle part, ne suggère que
`column` soit accepté.

**État** — **corrigé** : la recette de `url-state.mdx` donne la forme confirmée et explique la
distinction `column` / `field`, et le commentaire fautif de `src/composables/url-query-params-sync.ts`
est réparé, avec la raison, pour que personne ne le rétablisse. Rien à remonter à
`@sinequa/atomic-angular`.

**Reste ouvert, et c'est un autre sujet** : `QueryParams.filters` est typé `LegacyFilter[]` alors que
`Query.filters` préfère le modèle `Filter` / `ExprFilter`, documenté comme le remplaçant et
« removed in a future major ». `LIBRARY-DEFECTS.md` d'atomic le consigne déjà de son côté. La page le
dit en encadré plutôt que de l'ignorer.

---

## 14. La barre de multi-sélection est focalisable quand elle est invisible

**Trouvé par** la rédaction de `search/multi-selection.mdx`.

**Symptôme observable** — sur n'importe quelle page, tabuler jusqu'au bout amène sur trois ou quatre
boutons invisibles. Au lecteur d'écran, c'est une barre d'outils entière annoncée, disant « 0 items
selected », qui n'est pas à l'écran.

**Cause** — `MultiSelectionToolbar` est monté une fois dans `app.component.html`, hors du
`router-outlet`, et **toujours présent dans le DOM**. Sa révélation ne tient qu'à deux classes d'hôte
pilotées par `count() > 0` : une opacité et une translation. Ni `hidden`, ni `inert`, ni
`pointer-events-none` — donc l'élément reste dans l'ordre de tabulation et dans l'arbre
d'accessibilité en permanence.

**État** — **publié en piège**, et **à corriger** : c'est le composant de
`@sinequa/atomic-angular`, donc le correctif lui appartient — un `inert` conditionnel suffirait. Rien
dans son code ne montre que le problème ait été remarqué, ce qui, dans un dépôt qui commente aussi
abondamment son raisonnement a11y, suggère qu'il est passé inaperçu.

---

## 15. `COMPONENTS_FOR_DOCUMENT_TYPE` : un point d'extension qui n'en est pas

**Trouvé par** la rédaction de `search/result-cards.mdx`.

**Symptôme observable** — un développeur remplace la fonction fournie au token pour changer le
composant de carte, et rien ne change. Aucune erreur : la carte reste celle du registre.

**Cause** — `app.config.ts:112` fournit `COMPONENTS_FOR_DOCUMENT_TYPE`, mais son **seul**
consommateur dans la librairie est `DrawerPreviewComponent`, dont le JSDoc dit
« @deprecated we do not use it anymore » et que Mint n'instancie jamais. Le vrai chemin est un appel
de fonction direct depuis le template (`search-all.html` → `getArticleType` →
`getComponentsForDocumentType`). Supprimer le provider n'aurait aucun effet.

Trois clés voisines sont dans le même état : `DocumentTypeMap.previewComponent` (rien ne le lit, le
preview est du markup fixe), `getComponentsForArticle` (exporté, importé par personne) et
`DOCUMENT_TYPE_RECORD_KEY` — dont les deux appelants vivants codent `.docformat` en dur, ce qui rend
la « clé d'enregistrement configurable » non configurable.

**État** — **publié en encadré d'avertissement** sur la page, ce qui est le plus utile : une
documentation qui présenterait ce token comme le point d'extension enverrait le lecteur dans une
impasse silencieuse. Côté dépôt, le provider et les trois clés mortes sont supprimables — un
changement de code, hors périmètre ici.

---

## 16. `Article.$selected` : un champ requis que personne n'initialise ni ne lit

**Trouvé par** la rédaction de `search/multi-selection.mdx`.

**Symptôme observable** — aucun, et c'est le problème : un développeur qui écrit sa propre carte pilote
la sélection depuis `article.$selected` et obtient un comportement qui ne suit pas la barre d'outils.

**Cause** — `Article` déclare `$selected: boolean`, non optionnel, et rien ne l'initialise : un
enregistrement venant du serveur y a `undefined`. Mint l'écrit dans son gestionnaire de bascule et le
réécrit depuis le store à chaque changement, mais **rien ne le lit** — ni template, ni librairie, ni
autre composant. La vraie source de vérité est `multiSelection`. Le champ ne compile chez Mint que
parce que la carte élargit le type localement (`type Article = A & { [key: string]: any }`).

Dans la même zone, deux autres écarts type/code : `clear()` écrit `undefined` dans
`assistantIdsToAttach`, typé `string[]` ; et le JSDoc de `SelectionStore`, **dans le `.d.ts` livré**,
documente une signature `update(article, queryText)` et une méthode `updateQueryText` qui n'existe
pas. Ne pas citer ce JSDoc.

**État** — **publié en piège** sur la page, dans les termes utiles à qui remplace une carte. Le reste
appartient à `@sinequa/atomic`.

---

## 17. `@sinequa/atomic` est un lien symbolique vers la copie de travail locale

**Trouvé par** l'audit de `tabs-and-sorting`, qui a signalé que `grep -r` ne descendait pas dans ce
paquet.

**Ce que c'est** — `node_modules/@sinequa/atomic` n'est pas un paquet installé mais un lien :
`atomic -> /c/dev/atomic`. Or `package-lock.json` résout ce paquet vers le tarball publié **2.3.2**
sans `link: true`. Le lien est donc une surcharge **locale et non déclarée** : un `npm ci` sur un
clone neuf ou en CI installe bien la vraie 2.3.2.

**Pourquoi ça compte** — la copie de travail est en **2.4.0**, une mineure d'avance. Tout ce que j'ai
vérifié en écrivant ces pages l'a donc été contre 2.4.0, pas contre ce que Mint installe. Et la même
divergence affaiblit la garantie de mes propres vérificateurs : `check-imports` et `check-types`
valident les exemples contre 2.4.0, si bien qu'un exemple pourrait passer ici et échouer chez un
lecteur.

**Vérifié plutôt que supposé** — les affirmations porteuses des pages écrites tiennent en 2.3.2 :
`AuthMode` et ses constructeurs (introduits en 2.0, présents au tag `v2.3.2`), l'option
`sessionCookie` de `AuthMode.bearer`, les résolveurs `resolveOAuthProvider` / `resolveBearerToken`.
Aucune correction n'en découle.

**État** — **laissé, avec la raison.** Le lien est probablement délibéré, pour développer Mint contre
un atomic local sans publier ; c'est même ce que documente `[[reference_atomic_angular_local_dev]]`
pour la lib Angular. Deux choses à savoir tant qu'il est là : une vérification locale ne prouve rien
sur la version épinglée, et deux pièges de méthode s'ensuivent — `grep -r` depuis
`node_modules/@sinequa/` ne descend pas dans le lien et rend des « lu par personne » faux, alors que
nommer le chemin *à travers* le lien fonctionne ; et un contrôle vert en local ne l'est pas
nécessairement en CI.

---

## 18. `search-all-layout.md` est invisible mais servie

**Symptôme observable** — la page répond à `/mint/search-all-layout` et figure dans l'index de recherche,
mais aucune entrée de navigation n'y mène.

**Cause** — `docs/mint/meta.json` liste explicitement quatre dossiers sans `"..."` : tout ce qui n'est pas
listé est exclu de l'arbre. C'est aussi la seule page en français de la documentation.

**État** — **résolu par la réécriture** : sa matière d'accessibilité (les cinq zones de repère de la page
de recherche, la navigation F6) va dans `contributing/accessibility.mdx`.
