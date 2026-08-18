import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import { RootProvider } from "fumadocs-ui/provider/react-router";
import type { Route } from "./+types/root";
import "./app.css";
import SearchDialog from "@/components/search";
import NotFound from "./routes/not-found";
import { source } from "@/lib/source";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous"
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
  }
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="flex min-h-screen flex-col">
        <RootProvider search={{ SearchDialog }}>{children}</RootProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    if (error.status === 404) return <NotFound />;
    message = "Error";
    details = error.statusText;
  }

  // Une URL qui ne correspond a aucune page EST un 404, quelle que soit la forme de
  // l'erreur — et sur un hote statique elle n'en prend pas la forme.
  //
  // GitHub Pages sert `404.html` (le fallback SPA) pour une adresse inconnue, l'application
  // demarre donc sur cette URL, puis React Router va chercher le `<chemin>.data` de la
  // route : il n'existe pas, l'hote renvoie sa page 404 en HTML, et le parsing turbo-stream
  // echoue sur une erreur qui n'est pas un `isRouteErrorResponse` de statut 404. La branche
  // generique l'emportait donc, et une simple faute de frappe dans l'URL affichait
  // « Oops! An unexpected error occurred. » au lieu de la page « Not Found » du site.
  //
  // La question posee ici est la bonne, et elle ne depend pas de l'erreur : cette adresse
  // designe-t-elle une page ? Si non, c'est un 404.
  if (typeof window !== "undefined") {
    // `import.meta.env.BASE_URL` porte le base path que Vite a injecte au build : "/" en
    // local, "/sba-mint/" sur GitHub Pages. Sans le retirer, aucune adresse ne resoudrait
    // dans la forme deployee et TOUTES les erreurs deviendraient des 404.
    const base = import.meta.env.BASE_URL ?? "/";
    const pathname = window.location.pathname.startsWith(base) ? window.location.pathname.slice(base.length) : window.location.pathname;
    const slugs = pathname.split("/").filter(Boolean);
    if (!source.getPage(slugs)) return <NotFound />;
  }

  if (!isRouteErrorResponse(error) && import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="mx-auto w-full max-w-[1400px] p-4 pt-16">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full overflow-x-auto p-4">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
