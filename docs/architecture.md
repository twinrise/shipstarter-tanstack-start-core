# Architecture

A pnpm workspace run by Turborepo.

```
apps/
  web/          TanStack Start app: pages and the API server route (package name: web)
packages/
  api/          @repo/api: oRPC router, fetch handler, typed client
  ui/           @repo/ui: design tokens
tooling/
  typescript/   @repo/typescript-config: strict tsconfig presets
```

Workspace packages export their TypeScript source. There is no separate package build: the web app compiles them as part of its own build.

## Request flow

```
browser ──► TanStack Start (SSR pages)
   │
   └─ orpc.hello.queryOptions(...)  ── POST /api/rpc/hello ──►  routes/api/rpc/$.ts
                                                                   │
                                                          handleApiRequest (@repo/api/server)
                                                                   │
                                                          router.hello (Zod-validated input)
```

## API

`packages/api/src/router.ts` defines every procedure with oRPC. `procedure.ts` holds the base builder and the request context (`headers`). Inputs are validated with Zod. Invalid input answers `400 BAD_REQUEST`.

- `@repo/api/server` exports `handleApiRequest(request, prefix)`, a fetch handler. The web app mounts it at `/api/rpc` in `apps/web/src/routes/api/rpc/$.ts`, a TanStack Start server route. The splat (`$`) is the procedure path: `/api/rpc/health`, `/api/rpc/hello`, … Unknown paths answer 404.
- `@repo/api/client` exports `createApiClient`, typed from the router. It imports the router only as a type, so server code never reaches the browser bundle.

In the web app, `src/lib/orpc.ts` wraps the client with `createTanstackQueryUtils`. Components call procedures through TanStack Query, for example `useQuery(orpc.hello.queryOptions({ input: { name } }))`.

Procedures accept POST. A procedure opts in to GET with `.route({ method: "GET" })`. `health` does this so uptime checks can call `GET /api/rpc/health`.

The server logs unexpected errors (5xx and non-oRPC errors). Expected client errors (4xx) are not logged. In the browser, TanStack Query does not retry 4xx answers (`src/lib/query-client.ts`).

## Routing and data

TanStack Start file routes live in `apps/web/src/routes`. `src/router.tsx` builds the router from the generated `src/routeTree.gen.ts` and creates a TanStack Query client for each router: one per request on the server, one in the browser. The client is passed in the router context and provided to React in `__root.tsx`.

The Vite plugin rewrites `routeTree.gen.ts` during `dev` and `build`. Commit it with route changes. Oxlint, Oxfmt and the type-check skip it. Do not use the Router CLI to generate it: its output lacks the Start `Register` block the Vite plugin appends.

`__root.tsx` renders the HTML document, the head tags, the providers and the outlet. `index.tsx` is the home page. `components/not-found.tsx` renders 404s.

## UI and theming

`packages/ui/theme.css` defines the design tokens with shadcn/ui names:

- `:root` holds the light values and `.dark` overrides them. Neutrals come from Tailwind's `mist` palette and the brand color (`--brand`, `--primary`) from `sky`.
- `@theme inline` maps the tokens to Tailwind utilities: `bg-background`, `text-primary`, `fill-brand`, `rounded-lg`, …

`apps/web/src/styles/globals.css` imports Tailwind, the tokens and the fonts, and sets the base styles. The fonts are Geist Variable (body) and Space Grotesk Variable (headings), served from the Fontsource packages. Tailwind 4 runs through `@tailwindcss/vite`.

The color mode control (`components/color-mode-toggle.tsx`) offers System, Light and Dark, and takes a `labels` prop for translations. System is the default and follows the device. next-themes stores the choice in `localStorage` and sets the class on `<html>` before the page paints.

shadcn/ui components live in `apps/web/src/components/ui`. They use Base UI primitives (`base-luma` style, `mist` base color, CSS variables, `rsc` off). A component that renders another element takes a `render` prop, for example `<Button render={<a href="/" />} />`.

## Environment variables

`apps/web/src/env.ts` validates the app's variables with `@t3-oss/env-core` and Zod. Code reads them from the exported `env`. `vite.config.ts` imports the module, so a missing or invalid variable fails `vite dev` and `vite build`. Browser variables use the `VITE_` prefix and are passed from `import.meta.env` in `runtimeEnv`.

## Hosting

The same routes build for Node, Vercel and Cloudflare. `apps/web/vite.config.ts` picks the hosting plugin:

- **Nitro** (default) writes a Node server to `.output/` (`pnpm --filter web start`). When `VERCEL` is set, it writes the Vercel build output instead. `pnpm verify` and Playwright use this build.
- **Cloudflare** (`DEPLOY_TARGET=cloudflare`, `pnpm --filter web build:cloudflare`) uses `@cloudflare/vite-plugin`. `wrangler.jsonc` sets the entry to `@tanstack/react-start/server-entry`. Deploy with `wrangler deploy`, without `--config wrangler.jsonc`, because the plugin generates the config Wrangler must read.

[`docs/decisions/0001-one-app-two-hosting-plugins.md`](decisions/0001-one-app-two-hosting-plugins.md) explains why the two plugins stay separate.

## Testing

- **Unit:** Vitest, for plain TypeScript in packages (`src/**/*.test.ts`). `packages/api` tests procedures directly with `call`, and end to end through the fetch handler with the typed client.
- **End to end:** Playwright runs `apps/web/e2e/*.test.ts` against the Nitro production build. The tests cover the home page, the API demo (success and validation error), color mode (system default, manual choice, reload), plain HTTP calls to the API and 404s. CI also builds the Cloudflare target so it cannot drift.

## Tooling

- TypeScript 7 in strict mode with `noUncheckedIndexedAccess`. Presets live in `tooling/typescript`. The TanStack Start preset turns `verbatimModuleSyntax` off, because TanStack Start documents that it can pull server modules into the client bundle.
- [Ultracite](https://www.ultracite.ai/docs) with type-aware Oxlint and Oxfmt. The root `oxlint.config.ts` and `oxfmt.config.ts` cover the repo. `apps/web/oxlint.config.ts` adds the React rules.
- Turbo runs `type-check`, `test` and `build` per package. These depend on a `transit` task, so a change in a package invalidates the cache of every package that uses it. Turbo runs in strict env mode: a task sees only the variables it declares. `test:e2e` passes `CI` and `PLAYWRIGHT_BROWSERS_PATH` through.

## Decisions

`docs/decisions/` records decisions, one file each. See [`docs/decisions/README.md`](decisions/README.md).
