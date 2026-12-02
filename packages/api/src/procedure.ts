import { os } from "@orpc/server";

/** Per-request values every procedure can read. The server builds it from the incoming request. */
export interface Context {
  readonly headers: Headers;
}

/** Base builder for every procedure in the router. */
export const procedure = os.$context<Context>();
