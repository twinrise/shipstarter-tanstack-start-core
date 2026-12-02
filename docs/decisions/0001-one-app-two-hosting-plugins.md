# 0001: One app, two hosting plugins (Nitro and Cloudflare)

- **Status:** Accepted
- **Date:** 2026-12-03

## Context

Apps built from this core must deploy to Node (including Docker), Vercel and Cloudflare Workers. TanStack Start keeps the application code the same everywhere and chooses the host through a Vite plugin. Vercel's guide uses the Nitro plugin. Cloudflare's guide uses `@cloudflare/vite-plugin`, which replaces Nitro rather than running beside it. Local production runs and the Playwright tests need a Node server.

## Decision

`vite build` uses Nitro by default. It writes a Node server to `.output/`, or the Vercel build output when `VERCEL` is set. Setting `DEPLOY_TARGET=cloudflare` (`pnpm build:cloudflare`) uses `@cloudflare/vite-plugin` with `wrangler.jsonc` instead. The two plugins are never enabled in the same build. Routes, the API and the UI do not change between targets.

## Alternatives considered

- **Nitro's Cloudflare preset for everything.** One plugin, but it is not the integration Cloudflare supports for TanStack Start, and it skips the Workers Vite environment used for bindings and `wrangler deploy`.
- **A separate app per host.** Rejected: duplicated code, and it works against the framework's plugin-swap hosting model.

## Consequences

- Two build commands for one app. `pnpm verify` covers the Nitro build and the browser tests. CI also builds the Workers output so it cannot drift.
- `wrangler deploy` must run without `--config wrangler.jsonc`, or Wrangler ignores the config the Vite plugin generates.
- `nitro/vite` ships only in Nitro 3, which is still a release candidate. Revisit the pin when Nitro 3 is stable.
