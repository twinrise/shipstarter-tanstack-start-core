import {
  ApiIcon,
  ArrowRight01Icon,
  CloudServerIcon,
  ComputerTerminal01Icon,
  PaintBoardIcon,
  Route01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { ColorModeToggle } from "@/components/color-mode-toggle";
import { HelloDemo } from "@/components/hello-demo";
import { LogoMark } from "@/components/logo";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: Route01Icon,
    title: "TanStack Start",
    description:
      "File-based routes, server rendering and server routes on Vite.",
  },
  {
    icon: ApiIcon,
    title: "Typed API",
    description:
      "oRPC procedures with Zod validation, typed from server to UI.",
  },
  {
    icon: PaintBoardIcon,
    title: "Design system",
    description: "Tailwind CSS and shadcn/ui on shared tokens, light and dark.",
  },
  {
    icon: CloudServerIcon,
    title: "Deploy anywhere",
    description: "One app that builds for Node, Vercel and Cloudflare Workers.",
  },
];

const HomePage = () => (
  <>
    <header className="container flex h-16 items-center justify-between">
      <Link
        to="/"
        className="font-heading inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight"
      >
        <LogoMark />
        Shipstarter
      </Link>
      <ColorModeToggle />
    </header>

    <main className="container pt-16 pb-24 md:pt-24">
      <section aria-labelledby="hero-title" className="max-w-3xl">
        <p className="text-brand text-sm font-medium">TanStack Start core</p>
        <h1
          id="hero-title"
          className="mt-3 text-5xl leading-none font-semibold tracking-tight sm:text-6xl lg:text-7xl"
        >
          Shipstarter
        </h1>
        <p className="text-muted-foreground mt-6 max-w-xl text-lg leading-relaxed text-pretty">
          The foundation for your next product: pages, a typed API and a design
          system in one TypeScript monorepo.
        </p>
        <a
          href="#api-demo"
          className={buttonVariants({ size: "lg", className: "mt-8" })}
        >
          Try the API
          <HugeiconsIcon
            icon={ArrowRight01Icon}
            strokeWidth={2}
            aria-hidden="true"
          />
        </a>
      </section>

      <section aria-labelledby="features-title" className="mt-20">
        <h2 id="features-title" className="sr-only">
          What is included
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon, title, description }) => (
            <li key={title} className="bg-card/60 rounded-2xl border p-5">
              <HugeiconsIcon
                icon={icon}
                strokeWidth={2}
                className="text-brand size-5"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-medium">{title}</h3>
              <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="api-demo"
        aria-labelledby="api-demo-title"
        className="mt-20 scroll-mt-8"
      >
        <Card className="gap-0 pt-0 shadow-xl">
          <div className="bg-muted/40 text-muted-foreground flex items-center gap-2.5 border-b px-6 py-3">
            <HugeiconsIcon
              icon={ComputerTerminal01Icon}
              strokeWidth={2}
              className="size-4"
              aria-hidden="true"
            />
            <code className="text-xs">POST /api/rpc/hello</code>
          </div>
          <CardHeader className="pt-6">
            <CardTitle>
              <h2
                id="api-demo-title"
                className="text-xl font-semibold tracking-tight"
              >
                Live API demo
              </h2>
            </CardTitle>
            <CardDescription>
              The greeting comes from the <code>hello</code> procedure in{" "}
              <code>packages/api</code>. Try an empty name to see validation.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <HelloDemo />
          </CardContent>
        </Card>
      </section>
    </main>

    <footer className="border-t">
      <p className="text-muted-foreground container py-8 text-sm">
        Edit <code>apps/web/src/routes/index.tsx</code> to make this page yours.
      </p>
    </footer>
  </>
);

export const Route = createFileRoute("/")({
  component: HomePage,
});
