import { ORPCError } from "@orpc/client";
import { QueryClient } from "@tanstack/react-query";

const STALE_TIME_MS = 60_000;
const MAX_RETRIES = 2;

// A 4xx answer will not change on retry (bad input, missing auth), so fail fast.
const isClientError = (error: unknown) =>
  error instanceof ORPCError && error.status >= 400 && error.status < 500;

/** One client per router: per request on the server, once in the browser. */
export const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: STALE_TIME_MS,
        retry: (failureCount, error) =>
          !isClientError(error) && failureCount < MAX_RETRIES,
      },
    },
  });
