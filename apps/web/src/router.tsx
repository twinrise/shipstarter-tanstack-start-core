// Side-effect import: loads Start's type augmentation so server routes type-check.
import "@tanstack/react-start";
import { createRouter } from "@tanstack/react-router";

import { NotFound } from "@/components/not-found";
import { createQueryClient } from "@/lib/query-client";

import { routeTree } from "./routeTree.gen";

/** Called once per request on the server and once in the browser. */
export const getRouter = () =>
  createRouter({
    routeTree,
    context: { queryClient: createQueryClient() },
    defaultNotFoundComponent: NotFound,
    defaultPreload: "intent",
    scrollRestoration: true,
  });
