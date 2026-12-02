import { createTanstackQueryUtils } from "@orpc/tanstack-query";
import { createApiClient } from "@repo/api/client";

const apiUrl = () => {
  if (typeof window === "undefined") {
    throw new TypeError(
      "The API client only runs in the browser. On the server, call the procedure directly."
    );
  }
  return new URL("/api/rpc", window.location.origin);
};

/** Typed client for the API at `/api/rpc`. */
export const api = createApiClient({ url: apiUrl });

/** TanStack Query helpers, for example `useQuery(orpc.hello.queryOptions({ input }))`. */
export const orpc = createTanstackQueryUtils(api);
