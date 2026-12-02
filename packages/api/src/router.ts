import { z } from "zod";

import { procedure } from "./procedure";

const helloInput = z.object({
  name: z.string().trim().min(1).max(64),
});

export const router = {
  /** Uptime probe. Also reachable with a plain `GET /api/rpc/health`. */
  health: procedure
    .route({ method: "GET" })
    .handler(() => ({ status: "ok" as const })),

  hello: procedure
    .input(helloInput)
    .handler(({ input }) => ({ message: `Hello, ${input.name}!` })),
};

export type Router = typeof router;
