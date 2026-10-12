import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { appName, gitConfig } from "./shared";

// Cette doc est publiee sous /sba-mint/11.15.0/, a cote de la doc Docusaurus 11.14.0 qui
// garde la racine (/sba-mint/, /sba-mint/atomic/, … : liens externes a ne pas casser).
// La page de choix de version est un fichier statique frere : /sba-mint/versions/.
// On la deduit du base path du build (`/sba-mint/11.15.0/` -> `/sba-mint/versions/`) ;
// en local (base `/`) elle pointe vers `/versions/`, qui n'existe pas, sans consequence.
// Ici et non dans shared.ts : celui-ci est aussi importe par react-router.config.ts,
// hors Vite, ou `import.meta.env` n'existe pas.
const versionsUrl = `${import.meta.env.BASE_URL.replace(/[^/]+\/$/, "")}versions/`;

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      // JSX supported
      title: appName
    },
    // Hors du routeur : la page de versions est un fichier statique, pas une route.
    links: [{ text: "Versions", url: versionsUrl, external: true }],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`
  };
}
