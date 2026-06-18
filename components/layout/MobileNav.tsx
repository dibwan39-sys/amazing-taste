"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useLanguage } from "@/components/common/LanguageProvider";
import { LogoMark } from "@/components/common/Logo";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "./Navbar";

const EXTRA_LINKS = [
  { href: "/track-order", key: "nav.track" as const },
  { href: "/qr", key: "qr.title" as const },
];

export function MobileNav({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useLanguage();
  const pathname = usePathname();

  // Close on route change.
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 overflow-hidden md:hidden",
        open ? "pointer-events-auto" : "pointer-events-none"
      )}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-ink/40 transition-opacity",
          open ? "opacity-100" : "opacity-0"
        )}
      />
      <div
        className={cn(
          "gradient-noir absolute inset-y-0 end-0 flex w-72 max-w-[80%] flex-col p-6 shadow-soft transition-transform",
          open ? "translate-x-0" : "translate-x-full rtl:-translate-x-full"
        )}
      >
        <div className="mb-6 flex items-center justify-between">
          <LogoMark />
          <button
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-brand-300 ring-1 ring-brand-500/30"
          >
            ✕
          </button>
        </div>
        <nav className="flex flex-col gap-1">
          {[...NAV_LINKS, ...EXTRA_LINKS].map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={cn(
                  "rounded-xl px-4 py-3 text-base font-semibold transition",
                  active
                    ? "bg-brand-500/15 text-brand-300 ring-1 ring-brand-500/40"
                    : "text-white/70 hover:bg-white/5 hover:text-brand-300"
                )}
              >
                {t(link.key)}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
