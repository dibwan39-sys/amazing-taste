import { cn } from "@/lib/utils";

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  center = true,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 max-w-2xl",
        center && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <span className="mb-2 inline-block text-xs font-bold uppercase tracking-[0.25em] text-brand-500">
          {eyebrow}
        </span>
      )}
      <h2 className="heading-lg text-ink">{title}</h2>
      {center && <div className="gold-rule mt-4" />}
      {subtitle && <p className="lead mt-4 text-ink-soft">{subtitle}</p>}
    </div>
  );
}
