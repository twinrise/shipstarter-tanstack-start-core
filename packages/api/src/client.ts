import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { RouterClient } from "@orpc/server";

// Type-only import: the router's server code never reaches a client bundle.
import type { Router } from "./router";

export type ApiClient = RouterClient<Router>;

export type ApiClientOptions = ConstructorParameters<typeof RPCLink>[0];

/** Creates a client whose methods and types mirror the router. */
export const createApiClient = (options: ApiClientOptions): ApiClient =>
  createORPCClient(new RPCLink(options));
