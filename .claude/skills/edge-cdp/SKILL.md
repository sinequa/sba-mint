---
name: edge-cdp
description: Pilote un vrai Edge via le Chrome DevTools Protocol pour vérifier le comportement réel de Mint (https://localhost:4200, routes sur hash) — charger une URL, attendre l'authentification manuelle, évaluer du JS dans la page, lire le DOM / l'arbre d'accessibilité, capturer les réponses réseau JSON (/api/v1/app, custom JSON « general » / « agents », /api/v2/version), naviguer, prendre une capture d'écran. À déclencher quand il faut constater ce que l'application fait vraiment (feature flags, entrées de sidebar, licence, rendu d'une route) plutôt que le déduire du code.
argument-hint: "[route ou question] (ex. #/search, « flags allowAgent de general », « entrées de la sidebar »)"
metadata:
  internal: true
---

# Vérifier Mint dans un vrai Edge (CDP)

Script générique, sans dépendance : `scripts/edge-cdp.mjs` (Node >= 22, `WebSocket` global). Il
réutilise le client CDP et la gestion du certificat auto-signé de
`.claude/skills/a11y-audit/scripts/cdp-a11y.mjs` (import sans effet de bord). Pour un audit
d'accessibilité complet, utiliser plutôt le skill `a11y-audit`.

**stdout = un seul document JSON** (lisible, indenté) ; les messages de progression vont sur
stderr. Code de sortie 1 si la page n'est jamais prête.

## Avant de lancer

1. **Le serveur de dev tourne** : `npm start` (**HTTPS**, routes **sur le hash**). Une page s'atteint par
   `https://localhost:4200/#/search?q=…`, jamais par `/search`. `curl http://localhost:4200` renvoie une
   réponse vide : ce n'est pas une panne.
2. **Le 4200 est bien Mint.** Le `ng serve` d'atomic-angular écoute aussi sur 4200 et `<title>Sinequa</title>`
   ne les distingue pas. Le JSON de sortie contient `page.isMint` (présence de `app-sidebar`) : s'il vaut
   `false`, ne rien conclure.
3. **Prévenir l'utilisateur** qu'une fenêtre Edge va s'ouvrir : l'authentification OAuth est **manuelle**. Le
   script attend la présence de la sidebar (`--auth-timeout`, 5 min par défaut) et l'annonce sur stderr.
   Lancer la commande en arrière-plan si l'attente peut être longue.
4. **Profil jetable.** Le script démarre Edge avec `--user-data-dir` dans un dossier temporaire : un Edge déjà
   ouvert sur le profil par défaut absorbe le second lancement et **ignore** `--remote-debugging-port`. Ne
   jamais pointer `--profile` sur le profil habituel de l'utilisateur.
5. **Port** : défaut 9223 (l'audit a11y utilise 9222). Si un Edge CDP tourne déjà sur le port, il est
   réutilisé tel quel (aucune fenêtre n'est fermée, le script ne ferme jamais Edge).
6. **Lib liée périmée** : un serveur de dev peut servir une version ancienne d'une lib liée (`dist` rebuild non
   servi). Si le comportement ne colle pas au code : vider `.angular/cache` et redémarrer `npm start`.

## Options

| Option | Rôle |
|---|---|
| `--url <url>` | Page à charger (défaut `https://localhost:4200/#/`). Avec `--no-launch` et sans `--url`, aucune navigation |
| `--port <n>` | Port CDP (défaut 9223) |
| `--no-launch` | Réutiliser un Edge déjà lancé ; échoue s'il n'écoute pas |
| `--profile <dir>` | Profil Edge (défaut : dossier temporaire jetable) |
| `--no-reload` | Ne pas recharger quand la page est déjà sur l'URL (par défaut un rechargement rejoue les appels réseau, indispensable pour `--capture`) |
| `--auth-timeout <ms>` | Attente de l'authentification manuelle (défaut 300000) |
| `--ready <css>` | Condition « app prête » (défaut `app-sidebar a, app-sidebar button`) |
| `--settle <ms>` | Pause après le chargement (défaut 1500) |
| `--capture <regex>` | Capture les réponses réseau dont l'URL matche (répétable) ; corps JSON décodé dans `captures[].json` |
| `--custom-json <nom>` | Extrait un custom JSON (`general`, `agents`…) de la réponse `/api/v1/app` capturée, `data` déjà parsé |
| `--capture-timeout <ms>` | Attente max d'une réponse par motif (défaut 15000) |
| `--max-chars <n>` | Troncature des corps texte / HTML (défaut 20000 ; 0 = illimité) |
| `--edge-path <chemin>` | `msedge.exe` (sinon auto-détecté, ou variable `EDGE_PATH`) |

Étapes, exécutées **dans l'ordre d'écriture** après le chargement ; chacune ajoute une entrée à `steps[]` :

| Étape | Rôle |
|---|---|
| `--eval "<js>"` | Évalue une expression (promesses attendues, résultat par valeur). Répétable |
| `--eval-file <fichier>` | Idem depuis un fichier. Répétable |
| `--wait-for "<css>"` | Attend un sélecteur (30 s) |
| `--goto <url\|#route>` | Navigue ; `#/search?q=a` se résout sur l'URL courante, sans rechargement |
| `--dom <css>` | `outerHTML` du premier élément qui matche |
| `--ax-tree [css]` | Arbre d'accessibilité rendu (page entière ou sous-arbre), une ligne par nœud : `role "nom" [états]` |
| `--sidebar` | Entrées de la sidebar : `href`, `label`, `aria-current` |
| `--screenshot <chemin>` | Capture PNG (`.jpg` pour JPEG) ; `--full-page` pour la page entière |

## Exemples

Lire les `features` (`allowAgent`, `allowWorkspaces`, `allowAgentBuilder`, `agentHome`…) du custom JSON « general » (réponse `/api/v1/app`) :

```bash
node .claude/skills/edge-cdp/scripts/edge-cdp.mjs --capture "api/v1/app" --custom-json general
# puis lire customJsons[0].data.features dans la sortie
```

Liste des entrées de la sidebar, et l'état de la route `/agent` :

```bash
node .claude/skills/edge-cdp/scripts/edge-cdp.mjs --sidebar --goto "#/agent" --sidebar --screenshot out/agent.png
```

Licence / fonctionnalités serveur et custom JSON « agents » en une passe :

```bash
node .claude/skills/edge-cdp/scripts/edge-cdp.mjs \
  --capture "api/v[12]/(app|version)" --custom-json agents
```

Évaluer du JS (préférer une IIFE : un `const` top-level se redéclare mal d'un `--eval` à l'autre) :

```bash
node .claude/skills/edge-cdp/scripts/edge-cdp.mjs --no-launch --port 9333 --no-reload \
  --eval "document.querySelector('app-sidebar').hasAttribute('inert')" \
  --eval-file scripts-tmp/probe.js --ax-tree "app-sidebar"
```

Réutiliser un Edge déjà authentifié (autre session CDP) sans rien recharger ni naviguer :
`--no-launch --port <n> --no-reload` (sans `--url`).

## Rejouer les combinaisons de modes (ES-33873)

`scripts/mode-scenarios.mjs` vérifie, dans un vrai Edge, les modes « agent » / « search » de Mint : 20 scénarios
qui croisent la config agent (custom json « agents »), la licence (`agentStore`) et les flags de
`general.features` (`allowSearch`, `allowAgent`, `allowWorkspaces`, `allowAgentBuilder`, `agentHome`). Les réponses
`/api/v1/app` et `/api/v2/version` sont réécrites **localement** (domaine CDP `Fetch`) : le custom json de l'admin
et le backend ne sont jamais modifiés. Pour chaque scénario, le script compare l'attendu à la sidebar, à l'accès
direct aux routes (`/search`, `/collections`, `/chat`, `/workspaces`, `/agents`) et à la page d'accueil.

```bash
node .claude/skills/edge-cdp/scripts/mode-scenarios.mjs                  # les 20 scénarios
node .claude/skills/edge-cdp/scripts/mode-scenarios.mjs "allowSearch"    # filtre par nom
node .claude/skills/edge-cdp/scripts/mode-scenarios.mjs --port 9225      # port CDP (9225 par défaut)
```

Edge déjà à l'écoute sur le port : réutilisé ; sinon il est lancé et l'utilisateur s'authentifie à la main. Code de
sortie 1 si un scénario échoue. À rejouer après toute modification de `src/core/app-mode.service.ts` (et à mettre
à jour — tableau `SC` du script — si les règles changent).

## Pièges

- **Git Bash réécrit les chemins** : un argument qui commence par `/` (`--capture "/api/v1/app"`) devient
  `C:/Program Files/Git/api/v1/app` et ne capture rien. Écrire le motif sans `/` initial (`"api/v1/app"`) ou
  préfixer la commande par `MSYS_NO_PATHCONV=1`.
- **Captures vides** : la config est chargée pendant la redirection d'authentification, avant l'attache CDP ; si
  `captures` revient vide, relancer avec le rechargement activé (sans `--no-reload`) une fois connecté.
- **Échappements** : un JS injecté via `--eval` traverse le shell (PowerShell ou bash), d'où des soucis
  d'antislash, de guillemets et de backticks (un backtick ferme une chaîne ou est avalé par PowerShell).
  Dès que le code dépasse une ligne ou contient `\`, `` ` ``, `"` ou `$` : **`--eval-file`**.
- **Edge en arrière-plan sous CDP** : `requestAnimationFrame` et le focus peuvent ne pas se déclencher
  (le script active l'émulation de focus, mais ce n'est pas garanti). Asserter l'**état** (`inert`,
  `aria-hidden`, `aria-expanded`, `hidden`) plutôt que `document.activeElement`.
- **Captures réseau** : elles ne voient que les requêtes émises après l'attache. Sans rechargement
  (`--no-reload`), `/api/v1/app` n'est pas rejoué et la capture sort vide avec un message d'erreur.
- **Rien n'apparaît** : vérifier d'abord que le backend répond (`/api/v1/app` en 200 à travers le proxy
  `proxy.conf.json`), sinon la page reste vide ; voir `page.isMint` et l'attente d'authentification.
- **Certificat auto-signé** : géré par CDP (`Security.setIgnoreCertificateErrors`) ; `--ignore-certificate-errors`
  seul ne suffit plus avec Edge récent.
- Ne rien committer de ce qu'un test produit (captures, profils) ; écrire dans le dossier temporaire de la session.
