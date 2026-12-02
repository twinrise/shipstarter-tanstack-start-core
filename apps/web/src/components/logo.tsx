import { cn } from "@/lib/utils";

/** The shipstarter mark: two rising chevrons on a brand-colored tile. Matches public/favicon.svg. */
export const LogoMark = ({ className }: { readonly className?: string }) => (
  <svg
    viewBox="0 0 32 32"
    aria-hidden="true"
    className={cn("size-7 shrink-0", className)}
  >
    <rect width="32" height="32" rx="8" className="fill-brand" />
    <g
      fill="none"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="stroke-brand-foreground"
    >
      <path d="M10 15.5 16 9.5l6 6" />
      <path d="M10 22.5 16 16.5l6 6" opacity="0.6" />
    </g>
  </svg>
);
