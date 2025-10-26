import Footer from "@/components/footer";
import HeroUINavbar from "@/components/HeroUINavbar";
import {
  createRootRouteWithContext,
  Outlet,
  useMatches,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

import type { QueryClient } from "@tanstack/react-query";

interface RouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootComponent,
});

function RootComponent() {
  const matches = useMatches();

  // Check if current route is under __services layout
  const isServicesRoute = matches.some(
    (match) => match.routeId === "/_services"
  );

  const isContactRoute = matches.some((match) => match.routeId === "/_contact");

  if (isContactRoute) {
    return (
      <>
        <Outlet />
        <TanStackRouterDevtools />
      </>
    );
  }

  // If it's a services route, don't render the default layout
  if (isServicesRoute) {
    return (
      <>
        <Outlet />
        <TanStackRouterDevtools />
      </>
    );
  }

  // Default layout for all other routes
  return (
    <>
      <HeroUINavbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <TanStackRouterDevtools />
      <Footer />
    </>
  );
}
