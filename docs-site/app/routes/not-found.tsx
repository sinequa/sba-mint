import { HomeLayout } from "fumadocs-ui/layouts/home";
import { Link } from "react-router";
import { baseOptions } from "@/lib/layout.shared";

// Ce n'est plus une route : le splat de routes.ts est la page de documentation, et
// c'est l'ErrorBoundary de root.tsx qui rend ce composant sur un 404. Il n'a donc
// pas de types generes, et pas d'export `meta` — le titre passe par <title>.
export default function NotFound() {
  return (
    <HomeLayout {...baseOptions()}>
      <title>Not Found</title>
      <div className="flex flex-1 flex-col items-center justify-center p-4 text-center">
        <h1 className="mb-2 text-xl font-bold">Not Found</h1>
        <p className="text-fd-muted-foreground mb-4">This page could not be found.</p>
        <Link className="bg-fd-primary text-fd-primary-foreground rounded-full px-4 py-2.5 text-sm font-medium" to="/">
          Back to the documentation
        </Link>
      </div>
    </HomeLayout>
  );
}
