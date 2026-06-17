import Image from "next/image";
import { cn } from "@/lib/utils";

/** The Amazing Taste emblem (actual logo image from /public/logo). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-block h-11 w-[66px] shrink-0", className)}>
      <Image
        src="/logo/logo.png"
        alt="Amazing Taste"
        fill
        sizes="132px"
        priority
        className="object-contain drop-shadow-sm"
      />
    </span>
  );
}

/**
 * Full logo lockup. The emblem already contains the restaurant name in
 * Arabic and English, so no separate wordmark is rendered.
 */
export function Logo({
  label,
  className,
}: {
  label?: string;
  className?: string;
  /** kept for call-site compatibility */
  invert?: boolean;
}) {
  return (
    <span className={cn("flex items-center", className)}>
      <LogoMark className="h-12 w-[72px]" />
      <span className="sr-only">{label ?? "Amazing Taste"}</span>
    </span>
  );
}
