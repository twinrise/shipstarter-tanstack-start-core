import { createEnv } from "@t3-oss/env-core";

/**
 * The web app's environment variables, validated with Zod when the app starts and when Vite
 * builds. Read them from `env`, never from `process.env` or `import.meta.env` directly.
 *
 * - `server`: secrets and other values that must never reach the browser.
 * - `client`: values the browser needs. Names must start with `VITE_`, and each one has to be
 *   passed from `import.meta.env` in `runtimeEnv` so Vite can inline it.
 *
 * List every variable in `.env.example` too.
 */
export const env = createEnv({
  server: {},
  clientPrefix: "VITE_",
  client: {},
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});
