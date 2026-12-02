import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

// Importing the env module validates environment variables when Vite starts.
import "./src/env.ts";

// One app, two hosting plugins. Nitro (the default) builds the Node server and, when Vercel sets
// VERCEL, the Vercel output. DEPLOY_TARGET=cloudflare swaps in the Cloudflare Workers plugin
// instead. The two are never enabled together. See docs/decisions/0001.
const targetsCloudflare = process.env.DEPLOY_TARGET === "cloudflare";

export default defineConfig({
  server: {
    port: 3000,
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: targetsCloudflare
    ? [
        cloudflare({ viteEnvironment: { name: "ssr" } }),
        tailwindcss(),
        tanstackStart(),
        viteReact(),
      ]
    : [tailwindcss(), tanstackStart(), viteReact(), nitro()],
});
