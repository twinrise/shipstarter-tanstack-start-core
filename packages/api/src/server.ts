import { onError, ORPCError } from "@orpc/server";
import { RPCHandler } from "@orpc/server/fetch";

import { router } from "./router";

/** Logs unexpected failures. Expected client errors (4xx) are not logged. */
const reportError = (error: unknown) => {
  const isClientError = error instanceof ORPCError && error.status < 500;
  if (!isClientError) {
    console.error(error);
  }
};

const rpcHandler = new RPCHandler(router, {
  interceptors: [onError(reportError)],
});

/**
 * Fetch handler for the API. Serves procedures under `prefix` (for example `/api/rpc`)
 * and answers 404 for any path the router does not know.
 */
export const handleApiRequest = async (
  request: Request,
  prefix: `/${string}`
): Promise<Response> => {
  const result = await rpcHandler.handle(request, {
    prefix,
    context: { headers: request.headers },
  });

  if (!result.matched) {
    return new Response("Not Found", { status: 404 });
  }
  return result.response;
};
