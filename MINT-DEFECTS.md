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

**Trouvé par** `tools/docs/check-imports.mjs`, premier lancement.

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

**Trouvé par** lecture des sources, confirmé par `tools/docs/check-content.mjs` (8 lignes).

**Symptôme observable** — sur `/mint/configurations/customization/routes`, les caractères `:::tip`,
`:::warning` et `:::note` s'affichent littéralement dans la page.

**Cause** — le contenu de Mint est recopié **verbatim** par `sync-docs.mjs` (dépôt `mint-docs`, `transform: false`) ; seules
les librairies passent par `convertAdmonitions`. Ces six blocs, restés en syntaxe Docusaurus, n'ont donc
jamais été convertis, et rien ne le signalait.

**État** — **corrigé par la structure** : `check-content.mjs` échoue désormais dessus, et la page qui les
porte disparaît avec la réécriture. Le contrôle reste, lui, parce que la cause — la recopie verbatim —
reste.

---

## 3. Les liens `<Card href>` n'étaient jamais résolus

**Symptôme observable** — une carte « What's next » avec un `href` relatif mène à un 404 ; l'URL visée
est celle de la page courante avec le href accolé (`/mint/core/state/errors.mdx`).

**Cause** — `lib/remark-doc-links.ts` (dépôt `mint-docs`, comme `postbuild.mjs` ci-dessous) ne visitait que les nœuds `link` du mdast. Un `href` porté par un
composant JSX n'en est pas un. Et `postbuild.mjs` ne le voyait pas non plus : son contrôle de liens
ignorait tout href ne commençant pas par `/`. Contenu valide, build vert, 404 pour le lecteur.

**Conséquence visible dans les sources** — l'unique page de Mint qui utilisait des `<Card>`
(`how-to/authentication/index.mdx`) avait ses href écrits en root-absolu. C'était le contournement, sans
que personne l'ait noté comme tel.

**État** — **corrigé** : `remarkDocLinks` visite désormais les nœuds `mdxJsxFlowElement` /
`mdxJsxTextElement`, et `postbuild.mjs` échoue sur tout href relatif ayant survécu jusqu'à la sortie.

---

## 4. Des fragments présentés comme des fichiers complets

**Trouvé par** `tools/docs/check-types.mjs`, premier lancement : **54 erreurs sur 46 fichiers,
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

**Trouvé par** `tools/docs/check-content.mjs`.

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

**Trouvé par** `tools/docs/check-content.mjs`, dès sa réintroduction.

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

---

## 19. Le bouton de fermeture du preview ne retire pas `?id=` sur desktop

**Symptôme observable** — fermer le preview sur un écran large, puis recharger la page ou partager
l'URL : le preview se réouvre. Sur mobile, non.

**Cause** — `preview-navbar.ts` fait `queryParamsStore.patch({ id: undefined })` avec, en commentaire,
« remove the id query param to prevent the preview from opening again ». Mais `_updateUrlQueryParams`
construit ses paramètres depuis une liste fixe — `f`, `p`, `s`, `t`, `q`, `b`, `n` — qui ne contient pas
`id`, puis navigue en `queryParamsHandling: "merge"`, ce qui *préserve* les paramètres non nommés. Le
seul code qui supprime réellement `id` passe par `clearCurrentArticle()`, dont l'unique appelant du
dépôt est `PreviewComponent.onSheetClosed()` (`preview.ts`) — la logique de l'ancien `sheet-previewer.ts`,
fusionné dans `<preview mode="sheet">`. Le défaut subsiste donc dans les modes qui ne passent pas par la
sheet : le panneau en ligne de `/search` (≥ 1800px) et celui de `/chat`.

**Verdict** — publié en piège (`documents/preview.mdx`). Le commentaire est faux et devrait être corrigé
ou le code aligné : c'est un correctif d'une ligne côté librairie.

---

## 20. Un aller-retour d'onglet du preview détruit le document et double l'audit

**Symptôme observable** — passer sur l'onglet Summary puis revenir : spinner complet, rechargement du
document, position de défilement et zoom perdus, et **deux** événements d'audit émis (`Preview_Close`
puis un second `Doc_Preview`). Les deux sessions de chat du panneau meurent aussi.

**Cause** — les onglets sont des `TabPanel` de galactik, qui posent `class="hidden"` sur le panneau
inactif *et* exposent une entrée `preserveContent`. Mint ne la passe nulle part — recherche de
`preserveContent` dans `src/` : aucun résultat. La destruction déclenche `previewDataResource.destroy()`
et `previewService.close()`.

**Ce qui rend le constat solide** — le même dépôt évite explicitement ce piège ailleurs :
`preview-sidebar.html` (qui a remplacé `preview-dialog.html`) utilise `[hidden]` plutôt qu'un bloc
conditionnel, avec la raison écrite (« les deux `<assistant>` doivent rester montés ou la session de chat
meurt à chaque replidage »). Le même soin n'a pas été porté aux onglets.

**Périmètre** — le défaut n'existe qu'avec l'assistant. Sans lui, `preview-tabs` n'a qu'un onglet et ne
rend ni `Tabs` ni `TabPanel` : `<preview-content>` est monté une fois, sans aller-retour possible.

**Verdict** — publié en piège. Correctif probable : `preserveContent` sur les trois `TabPanel`. À
mesurer avant, parce que garder le document monté a un coût mémoire.

---

## 21. `PreviewService.selectedHighlightId` est en écriture seule, et sa JSDoc décrit un comportement absent

**Symptôme observable** — aucun. C'est le problème : la JSDoc promet de restaurer le highlight
sélectionné à la réactivation d'une catégorie, et rien ne le fait.

**Cause** — le champ est écrit à un seul endroit et lu à aucun. Dans le même service, `toggle(extracts,
entities)` est l'unique autre émetteur du message `highlight` et **n'a aucun appelant**.

**Verdict** — laissé. Ni l'un ni l'autre n'est enseigné dans la documentation, donc rien à publier ; à
remonter comme nettoyage de librairie.

---

## 22. `preview-navigator` : des `aria-label` en français codés en dur, et dupliqués

**Symptôme observable** — un lecteur d'écran en anglais annonce « Page précédente » ; et il annonce la
**même** chose pour le bouton « première page » et pour « page précédente », puis « Page suivante » pour
« suivante » et pour « dernière ». Deux paires de boutons indistinguables.

**Cause** — les libellés sont des chaînes littérales françaises dans un composant de
`@sinequa/atomic-angular`, sans passer par la traduction. Mint monte ce composant.

**Verdict** — laissé ici, à remonter à la librairie : ce n'est pas corrigeable depuis Mint. C'est à la
fois un défaut d'accessibilité et d'internationalisation, dans un composant partagé.

---

## 23. Le compteur de pages du preview ne suit jamais le document

**Symptôme observable** — faire défiler un document paginé à la main : l'affichage « 3 / 47 » reste là
où le dernier clic sur un bouton l'a laissé.

**Cause** — deux noms qui ne se rencontrent jamais. `preview.js` émet `current-page` ; la librairie
écoute `page-changed`, que `preview.js` n'envoie jamais. Donc la valeur que rend `<preview-navigator>`
n'est avancée qu'optimistement par les boutons, et semée une fois au chargement par `page-info`. Le
signal propre de Mint suit bien le document, mais ne s'en sert que pour restaurer la page après un
changement de conversion.

**Verdict** — publié en piège. Le correctif est un renommage d'un côté ou de l'autre, mais lequel est
une décision de librairie : `current-page` a un consommateur (Mint), `page-changed` n'en a pas.

---

## 24. `TRUSTED_ORIGINS` embarque deux origines de développement en production

**Symptôme observable** — aucun à l'usage. Visible en lisant `src/assets/preview.js` d'un build de
production : l'allowlist des messages entrants de l'iframe contient `http://localhost:4200` et
`https://localhost:4200` en plus de son origine.

**Cause** — c'est un asset statique, recopié verbatim par le build ; il n'y a aucun conditionnel de
compilation pour les retirer.

**Pourquoi ce n'est pas critique** — un attaquant ne peut pas faire servir une page depuis
`localhost:4200` dans le navigateur de la victime. Mais c'est un élargissement réel de la surface
entrante, et exactement ce qu'un audit relève.

**Verdict** — publié en piège (`documents/iframe-protocol.mdx`). Correctif possible : dériver la liste
d'une variable remplacée au build.

---

## 25. Trois commentaires que le code contredit, dans le seul preview

**Symptôme observable** — un développeur suit le commentaire et code contre une contrainte qui n'existe
plus, ou cherche un champ que rien ne lit.

1. `preview.js` documente `@param highlights[].color` comme « la couleur du highlight ». Le CSS généré
   ne contient **aucune** déclaration `color`.
2. `preview-content.ts` justifie son délai par « maintenu sous le délai de ~400 ms de `preview.js` ».
   **Ce délai a été supprimé** — `preview.js` note lui-même sa suppression, et `400` n'apparaît plus
   nulle part dans le fichier. L'autre moitié du commentaire reste valable.
3. `preview-navbar.ts` : voir le constat 19.

**Verdict** — corrigés en documentation (les trois sont publiés en piège aux pages concernées) ; les
commentaires eux-mêmes restent à corriger dans le code. Les deux premiers sont des corrections d'une
ligne, sans risque.

---

## 26. `QueryParams.id` est déclaré, jamais sérialisé, jamais parsé

**Symptôme observable** — un développeur qui lit le type conclut que `id` fait partie de l'état d'URL
géré, écrit du code qui s'appuie sur `queryParamsStore.id`, et obtient toujours `undefined`.

**Cause** — trois couches se contredisent. Dans `@sinequa/atomic`, `QueryParams.id` est déclaré avec le
commentaire « document id if there's one opened », mais `getQueryParamsFromUrl` ne le parse pas et
`getUrlParamsFromQueryParams` ne le sérialise pas. Dans `atomic-angular`, `QueryParamsStore.setFromUrl`
*déstructure* bien `id` — mais son unique appelant est dans une branche inversée,
`if (!url) { this.router.navigateByUrl(url); this.queryParamsStore.setFromUrl(url); }`, donc toujours
appelé avec `null`, et il retourne immédiatement.

L'`id` est en réalité géré ailleurs, par `SelectionService.updateArticleIdInQueryParams` et un
`replaceState`.

**Verdict** — laissé, à remonter. La branche inversée est un bug franc de librairie ; le champ déclaré
et inerte en est la conséquence visible.

---

## 27. Quatre types que le code traite autrement que leur déclaration

**Symptôme observable** — le compilateur autorise ce qui casse à l'exécution, ou l'inverse.

- `PreviewData.conversions` est **non optionnel**, et chaque lecture le traite comme optionnel
  (`previewData()?.conversions?.length`), jusqu'à un `NonNullable<…>` sans effet pour s'en excuser.
- `SelectionStore.assistantIdsToAttach` est typé `string[]` et initialisé `[]`, mais `clear()` y écrit
  `undefined`.
- `worker.js` renvoie `undefined` quand `previewData` est faux, le worker le poste quand même, et
  l'hôte lit `message.data.extracts.length` — donc un `TypeError`. Inatteignable en pratique grâce à un
  garde en amont, mais c'est une arête réelle.
- `PreviewHighlight.name` est une union de noms connus, **non vérifiée à l'exécution** : une faute de
  frappe ne colore rien, en silence.

**Verdict** — le dernier est publié en piège (`documents/highlights.mdx`), parce qu'un intégrateur le
rencontre. Les trois autres sont laissés, à remonter : ils ne concernent que qui édite ces fichiers.

---

## 28. Le JSON `routes` conserve en silence une entrée qui nomme un onglet inexistant

**Symptôme observable** — deux, selon le cas. Une entrée qui porte un `wsName` et nomme un onglet que
la requête n'a pas est gardée, sans erreur, et produit un onglet qui ne rend rien. Et un onglet **omis**
du JSON revient dans la barre — mais **en dernière position**, pas à sa place configurée.

**Cause** — la validation ne s'applique qu'aux entrées *sans* `wsName`. Le tri en ordre de requête aussi :
tout ce qui porte un `wsName` — ce qui inclut chaque onglet réajouté, à qui l'on donne le nom de la
première requête — est concaténé après. S'y ajoute un risque de doublon : les enfants ne sont dédupliqués
que contre les enfants statiques préexistants, donc une entrée qui redirige un onglet en gardant le même
`path` coexiste avec l'original réajouté.

**Verdict** — publié (`search/tabs-and-sorting.mdx`), dans le corps plutôt qu'en piège : c'est le
comportement, pas un accident, et il faut le connaître avant d'écrire le JSON.

---

## 29. Huit champs de `CCTab` et `CCTabSearch` n'ont aucun lecteur dans le frontend

**Symptôme observable** — un intégrateur configure `excludedIndices` ou `columnIsTree` et cherche
l'effet côté client. Il n'y en a pas — mais il peut y en avoir un côté serveur, ce qui rend le constat
ambigu sans cette liste.

**Cause** — recherche exhaustive dans `src/`, `C:\dev\atomic\src`, `C:\dev\atomic\dist`,
`atomic-angular` (sources et bundle livré), `@sinequa/ui`, `@sinequa/galactik`, `@sinequa/assistant` et
`@sinequa/agent` : `excludedIndices`, `excludedAggregations`, `loadAggregationsForSelectedTab`,
`totalIsSumOfTabTotals`, `columnIsTree`, `valueLevels`, `postGroupBy`, `mergeGroups` — plus
`CCTab.isDefault` et `CCTab.value` — n'apparaissent que dans leur propre déclaration de type.

**Nuance de formulation, qui compte** — l'application les *reçoit* (toute la `CCQuery` arrive dans le
store d'application) ; elle ne les *lit* pas. Dire « l'application ne les voit pas » serait faux.

**Verdict** — publié en tableau (`search/tabs-and-sorting.mdx`), avec la colonne « lu / serveur
seulement ». Ce n'est pas un défaut : c'est de la configuration serveur, et le tableau est là pour que
personne ne la cherche du mauvais côté.

---

## 30. Le prerender de `/` échoue par intermittence, et le message est vide

**Symptôme observable** — `npm run build` dans `docs-site/` (aujourd'hui le dépôt `mint-docs`) s'arrête sur
`Error: Prerender: Request failed for /:` sans message, avant toute page. Aucun fichier produit. Relancer
suffit.

**Ce qui est établi** — `/` est le **premier** chemin prerendu ; son `.data` réussit, donc le loader va
bien, et c'est le rendu **HTML** qui échoue. La concurrence vaut 1, donc aucune course entre pages.
L'index de recherche n'est pas en cause : il n'est même pas atteint (`api/search` absent de la sortie).
Le rendu mermaid n'est pas en cause : la page racine n'a aucun diagramme, et `renderMermaidSVG` est
stable sur 300 appels. Le tas par défaut est de 4,3 Go pour un index de 6 Mo, donc pas une saturation
mémoire.

**Non reproduit** — cinq builds consécutifs verts après instrumentation, ~90 s chacun. L'erreur brute
n'a donc pas pu être capturée.

**Une piste, et un défaut amont au passage** — le prerender passe par un vrai serveur de prévisualisation
et un `AbortSignal.timeout(10_000)` **non configurable**. Le rendu de `/` est le premier, donc il paie
tous les coûts de démarrage à froid. Et le gestionnaire d'erreur de React Router distingue le
dépassement de délai de l'échec en testant `request.signal?.aborted` — sur une `Request` construite
**sans signal**, donc toujours faux : **un dépassement de délai se rapporte en « Request failed »**. Ce
qui expliquerait exactement le symptôme, message vide compris.

**Verdict** — laissé, avec ce qui a été écarté. À reprendre si la fréquence remonte ; le discriminateur
cassé est à signaler à React Router.

---

## 31. Passer de panneau à sheet (ou l'inverse) recharge le document

**Symptôme observable** — avec un document ouvert sur `/search`, redimensionner la fenêtre au travers de
1800px (ou de 1024px, entre les layouts desktop et mobile) : le document se recharge. Zoom, page et
highlights sont perdus, et un nouvel appel `POST api/v1/preview` part.

**Cause** — ce sont deux instances différentes de `<preview>`. `search-desktop-layout.html` rend le
panneau dans un `@if (state.hasPreview() && inlinePreview())` et la sheet dans un `@if (!inlinePreview())` ;
et les layouts desktop et mobile sont deux composants distincts. Le changement de mode détruit une
instance et en crée une autre, donc une nouvelle iframe. L'agrandissement, lui, ne recharge rien : la
même surface change de forme (popover promu dans le top layer pour un panneau, classes de la sheet
sinon) sans que `<preview-content>` change de parent — c'est précisément ce qui évite le double appel
sur un gros document.

**Verdict** — laissé : le cas ne se produit qu'en redimensionnant la fenêtre avec un document ouvert.
Correctif possible en deux temps : faire du panneau et de la sheet deux états de la même surface (le
panneau est déjà un popover dans le flux ; la sheet serait ce popover ancré à droite, avec son fond
rendu inerte et son scrim), puis remonter une instance unique au-dessus des layouts pour survivre au
seuil de 1024px.
