import { cn } from "@/lib/utils";

/** Shopping cart glyph (inherits text color via `fill="currentColor"`). */
export function CartIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-4 w-4", className)}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M7.5 18a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm9 0a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM2 2a1 1 0 100 2h1.2l.5 2.2 1.6 7.2A2 2 0 007.25 15h9.9a1 1 0 100-2H7.25l-.27-1.2h9.86a2 2 0 001.95-1.55l1.13-4.9A1 1 0 0018.94 4H5.7l-.34-1.55A1 1 0 004.38 2H2z" />
    </svg>
  );
}
