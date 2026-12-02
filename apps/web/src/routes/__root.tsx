import type { QueryClient } from "@tanstack/react-query";
import {
  createRootRouteWithContext,
  HeadContent,
  Outlet,
  rootRouteId,
  Scripts,
  useRouteContext,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import { NotFound } from "@/components/not-found";
import { Providers } from "@/components/providers";

import globalsCss from "@/styles/globals.css?url";

export interface RouterContext {
  readonly queryClient: QueryClient;
}

const RootDocument = ({ children }: { readonly children: ReactNode }) => (
  // next-themes adds the color mode class to <html> before hydration, hence the warning opt-out.
  <html lang="en" suppressHydrationWarning>
    <head>
      <HeadContent />
    </head>
    <body>
      {children}
      <Scripts />
    </body>
  </html>
);

const RootComponent = () => {
  const { queryClient } = useRouteContext({ from: rootRouteId });

  return (
    <Providers queryClient={queryClient}>
      <Outlet />
    </Providers>
  );
};

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Shipstarter for TanStack Start Core Demo" },
      {
        name: "description",
        content: "A full-stack TanStack Start app built with Shipstarter.",
      },
    ],
    links: [
      { rel: "stylesheet", href: globalsCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootDocument,
  component: RootComponent,
  notFoundComponent: NotFound,
});
