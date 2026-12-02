import { describe, expect, it } from "vitest";

import { createApiClient } from "./client";
import { handleApiRequest } from "./server";

const prefix = "/api/rpc";
const origin = "http://localhost";

const client = createApiClient({
  url: `${origin}${prefix}`,
  fetch: async (request) => await handleApiRequest(request, prefix),
});

describe(handleApiRequest, () => {
  it("serves procedures to the typed client", async () => {
    await expect(client.hello({ name: "Grace" })).resolves.toStrictEqual({
      message: "Hello, Grace!",
    });
  });

  it("passes validation errors through to the client", async () => {
    await expect(client.hello({ name: "" })).rejects.toMatchObject({
      code: "BAD_REQUEST",
      status: 400,
    });
  });

  it("answers a plain GET on the health procedure", async () => {
    const response = await handleApiRequest(
      new Request(`${origin}${prefix}/health`),
      prefix
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toStrictEqual({
      json: { status: "ok" },
    });
  });

  it("answers 404 for an unknown procedure", async () => {
    const response = await handleApiRequest(
      new Request(`${origin}${prefix}/missing`, { method: "POST" }),
      prefix
    );

    expect(response.status).toBe(404);
  });

  it("answers 404 outside the prefix", async () => {
    const response = await handleApiRequest(
      new Request(`${origin}/elsewhere`),
      prefix
    );

    expect(response.status).toBe(404);
  });
});
