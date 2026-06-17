import { cn } from "@/lib/utils";

type Tone = "brand" | "accent" | "spicy" | "veg" | "neutral";

const tones: Record<Tone, string> = {
  brand: "bg-brand-100 text-brand-700",
  accent: "bg-accent-100 text-accent-700",
  spicy: "bg-red-100 text-red-600",
  veg: "bg-accent-100 text-accent-700",
  neutral: "bg-brand-50 text-ink-soft",
};

export function Badge({
  children,
  tone = "brand",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return <span className={cn("chip", tones[tone], className)}>{children}</span>;
}
