import { handleApiRequest } from "@repo/api/server";
import { createFileRoute } from "@tanstack/react-router";

const handle = async ({ request }: { request: Request }) =>
  await handleApiRequest(request, "/api/rpc");

// Every path under /api/rpc goes to the oRPC handler, which answers 404 for unknown procedures.
export const Route = createFileRoute("/api/rpc/$")({
  server: {
    handlers: {
      GET: handle,
      HEAD: handle,
      POST: handle,
      PUT: handle,
      PATCH: handle,
      DELETE: handle,
    },
  },
});
