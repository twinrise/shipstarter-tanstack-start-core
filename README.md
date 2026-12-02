# Shipstarter TanStack Start Core

The Shipstarter core: a TypeScript monorepo for a full-stack [TanStack Start](https://tanstack.com/start) app with a typed API and a themeable design system. Start every new product from here.

**[Live demo](https://tanstack-start-core-demo.shipstarter.dev)**, running on Cloudflare Workers.

| Path | What it is |
| --- | --- |
| `apps/web` | The TanStack Start app. Serves the pages, and the API at `/api/rpc` |
| `packages/api` | `@repo/api`: oRPC procedures validated with Zod, the fetch handler, a typed client |
| `packages/ui` | `@repo/ui`: design tokens (colors, radii) for Tailwind CSS |
| `tooling/typescript` | `@repo/typescript-config`: strict TypeScript presets |

The web app uses Tailwind CSS 4 and shadcn/ui on Base UI. The neutrals come from Tailwind's `mist` palette and the brand color from `sky`. Headings use Space Grotesk and body text uses Geist. Users can pick System, Light or Dark color mode. System is the default.

[`docs/architecture.md`](docs/architecture.md) explains how the pieces fit together.

## Built with Shipstarter

| Product | What it is |
| --- | --- |
| [Maxh3: MiniMax H3 AI video generator](https://maxh3.io/) | Generate 4–15 s AI videos with MiniMax H3 (Hailuo 3) at native 2K with stereo audio, from text, images, video or audio references, then edit them by describing the change. |
| [H3img: MiniMax H3 Image AI image generator](https://h3img.app/) | Generate and edit native 4K AI images with MiniMax H3 Image, with up to 16 reference images in one scene and edits you describe in words. |
| [AI Rap Video: two-photo AI rap video generator](https://rapvideoai.io/) | Turn two photos into an AI rap video: the AI writes an original rap around your subject and stages you and a friend in the Hotel Lobby trend or 7 other sets. No app, ready in minutes. |

See them all on [twinrise.github.io](https://twinrise.github.io/).

## Requirements

- Node.js 26 (see `.nvmrc`).
- pnpm 12.23.0, the version in `packageManager`. Node 26 does not ship Corepack, so install it with `npm install -g pnpm@12.23.0`.

## Getting started

```sh
nvm use
pnpm install
pnpm dev
```

The app runs on http://localhost:3000. No environment variables are required. `apps/web/.env.example` lists the optional ones.

## Commands

Run them from the repository root. Turbo runs each task in every package that defines it and caches the results. Lint and format run once for the whole repo through Ultracite. To target one package, add `--filter`, for example `pnpm --filter @repo/api test`.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the web app in development mode |
| `pnpm check` | Ultracite (format check + type-aware lint), type-check and unit tests. Never writes files |
| `pnpm verify` | `check`, then the production build and the end-to-end tests |
| `pnpm build` | Build the web app for Node and Vercel (Nitro) |
| `pnpm --filter web build:cloudflare` | Build the web app for Cloudflare Workers |
| `pnpm test` | Unit tests (Vitest). One file: `pnpm --filter @repo/api test src/router.test.ts` |
| `pnpm test:e2e` | Build the web app, then run the Playwright tests against the build |
| `pnpm fix` | Apply Ultracite formatting and lint fixes. `pnpm format` is an alias |

The end-to-end tests need Chromium once: `pnpm --filter web exec playwright install chromium`.

`pnpm dev` and `pnpm build` regenerate `apps/web/src/routeTree.gen.ts`. Commit it whenever you add or rename a route. `pnpm check` does not write it.

## Deployment

The application code is the same on every host. Only the Vite hosting plugin changes.

| Host | Plugin | Build and run |
| --- | --- | --- |
| Node, Docker, local production | Nitro (default) | `pnpm --filter web build`, then `pnpm --filter web start` |
| Vercel | Nitro | `pnpm --filter web build`. Vercel sets `VERCEL`, so Nitro writes its output |
| Cloudflare Workers | `@cloudflare/vite-plugin` | `pnpm --filter web build:cloudflare`, then `pnpm --filter web deploy:cloudflare` |

Nitro's Vite plugin (`nitro/vite`) only exists in Nitro 3, which is still a release candidate. TanStack Start's Node and Vercel guides use it.

### Vercel

1. Import the repository and set the root directory to `apps/web`. Vercel installs the whole pnpm workspace from the repository root.
2. Pick the TanStack Start framework preset. The build command is the package's `pnpm build`.
3. No environment variables are needed.

### Cloudflare Workers

`apps/web/wrangler.jsonc` points `main` at `@tanstack/react-start/server-entry` and turns on `nodejs_compat`. Rename the Worker (`name`) if `shipstarter-web` is taken on your account.

From `apps/web`:

```sh
pnpm build:cloudflare
pnpm exec wrangler deploy
```

Do not pass `--config wrangler.jsonc`. The Cloudflare Vite plugin writes a generated config to `.wrangler/deploy` that points at the built Worker and assets. Wrangler picks it up only when no config is forced.

`pnpm preview:cloudflare` runs the Workers build locally. Run `pnpm build:cloudflare` first.

For Workers Builds, set the root directory to `apps/web`, the build command to `pnpm build:cloudflare` and the deploy command to `pnpm exec wrangler deploy`.

## Common tasks

- **Add an API procedure** to `packages/api/src/router.ts`. Pages call it through the `orpc` helper in `apps/web/src/lib/orpc.ts`, fully typed.
- **Add a page** as a file in `apps/web/src/routes`. Run `pnpm dev` or `pnpm build`, then commit `apps/web/src/routeTree.gen.ts`.
- **Add a UI component** with `pnpm --dir apps/web exec shadcn add <name>`, then run `pnpm fix`.
- **Change the look** by editing the `:root` (light) and `.dark` tokens in `packages/ui/theme.css`. Fonts are set in `apps/web/src/styles/globals.css`.
- **Add an environment variable** to the app's `src/env.ts` and its `.env.example`. Browser variables need the `VITE_` prefix.
- **Record a decision** in `docs/decisions/` (see the template there).

## CI

`.github/workflows/ci.yml` runs on every pull request and on pushes to `main`:

- **Check** runs `pnpm check`.
- **Web** installs only the web app and the packages it uses, builds the Nitro output, runs Playwright, then builds the Cloudflare Workers output. Playwright reports and traces are uploaded when a test fails.

Both jobs fail if they change a tracked file.

## Third-party code

The components in `apps/web/src/components/ui/` contain code from [shadcn/ui](https://github.com/shadcn-ui/ui).

<details>
<summary>shadcn/ui MIT license</summary>

```text
MIT License

Copyright (c) 2023 shadcn

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

</details>

`.agents/skills/ultracite` is the Ultracite agent skill from [haydenbleasel/ultracite](https://github.com/haydenbleasel/ultracite), pinned in `skills-lock.json`.
