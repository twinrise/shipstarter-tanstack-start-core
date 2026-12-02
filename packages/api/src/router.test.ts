import { call } from "@orpc/server";
import { describe, expect, it } from "vitest";

import { router } from "./router";

const context = { headers: new Headers() };

describe("health", () => {
  it("returns ok", async () => {
    await expect(
      call(router.health, undefined, { context })
    ).resolves.toStrictEqual({ status: "ok" });
  });
});

describe("hello", () => {
  it("trims the name before greeting", async () => {
    await expect(
      call(router.hello, { name: "  Grace " }, { context })
    ).resolves.toStrictEqual({ message: "Hello, Grace!" });
  });

  it("rejects a name that is only whitespace", async () => {
    await expect(
      call(router.hello, { name: "  " }, { context })
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });

  it("rejects a name longer than 64 characters", async () => {
    await expect(
      call(router.hello, { name: "x".repeat(65) }, { context })
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });
});
