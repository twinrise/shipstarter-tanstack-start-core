import { Link } from "@tanstack/react-router";

import { buttonVariants } from "@/components/ui/button";

export const NotFound = () => (
  <main className="container py-24">
    <p className="text-brand text-sm font-medium">404</p>
    <h1 className="mt-2 text-3xl font-semibold tracking-tight">
      Page not found
    </h1>
    <p className="text-muted-foreground mt-3">
      The page you are looking for does not exist or has moved.
    </p>
    <Link
      to="/"
      className={buttonVariants({ variant: "outline", className: "mt-8" })}
    >
      Back to home
    </Link>
  </main>
);
