# apps/web

The TanStack Start app (Vite, file-based routes). Read the root [`AGENTS.md`](../../AGENTS.md) and [`docs/architecture.md`](../../docs/architecture.md) first.

- Pages live in `src/routes`. `__root.tsx` renders the HTML document and the providers. `index.tsx` is the home page.
- A server route exports `server.handlers` from `createFileRoute`. `src/routes/api/rpc/$.ts` hands every `/api/rpc/*` request to `@repo/api`.
- The router context carries the TanStack Query client (`src/router.tsx`). Read it with `useRouteContext`. Do not create query clients elsewhere.
- No Next.js: no `next/link`, `next/image`, App Router, route handlers or `NEXT_PUBLIC_` variables.
- `pnpm build` uses Nitro: a Node server in `.output/`, or the Vercel output when `VERCEL` is set. `pnpm build:cloudflare` uses the Cloudflare Vite plugin. See the root README.
- After adding or renaming a route, run `pnpm dev` or `pnpm build` and commit `src/routeTree.gen.ts`. Never edit or format it, and do not generate it with the Router CLI.
- shadcn/ui runs on Base UI (`base-luma` style, `mist` base color). A component that renders another element takes a `render` prop, for example `<Button render={<a href="/" />} />`.
- The TypeScript preset turns `verbatimModuleSyntax` off because TanStack Start documents that it can pull server modules into the client bundle. Leave it off.
