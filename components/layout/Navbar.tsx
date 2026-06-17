"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLanguage } from "@/components/common/LanguageProvider";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { Logo } from "@/components/common/Logo";
import { useCart } from "@/lib/cart";
import { brand } from "@/config/brand";
import { cn } from "@/lib/utils";
import { MobileNav } from "./MobileNav";

export const NAV_LINKS = [
  { href: "/", key: "nav.home" as const },
  { href: "/menu", key: "nav.menu" as const },
  { href: "/offers", key: "nav.offers" as const },
  { href: "/reviews", key: "nav.reviews" as const },
  { href: "/gallery", key: "nav.gallery" as const },
  { href: "/contact", key: "nav.contact" as const },
];

export function Navbar() {
  const { t, locale } = useLanguage();
  const { count, openCart } = useCart();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-brand-500/15 bg-noir/90 backdrop-blur-md">
      <nav className="container-page flex h-[68px] items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" aria-label={locale === "ar" ? brand.name.ar : brand.name.en}>
          <Logo label={locale === "ar" ? brand.name.ar : brand.name.en} invert />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm font-semibold transition",
                    active
                      ? "bg-brand-500/15 text-brand-300 ring-1 ring-brand-500/40"
                      : "text-white/70 hover:bg-white/5 hover:text-brand-300"
                  )}
                >
                  {t(link.key)}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <LanguageSwitcher />

          <button
            onClick={openCart}
            aria-label={t("nav.cart")}
            className="relative grid h-10 w-10 place-items-center rounded-full bg-white/5 text-brand-300 ring-1 ring-brand-500/30 transition hover:bg-brand-500/15"
          >
            <span aria-hidden>🛒</span>
            {count > 0 && (
              <span className="absolute -end-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-500 px-1 text-[11px] font-bold text-noir">
                {count}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Menu"
            className="grid h-10 w-10 place-items-center rounded-full bg-white/5 text-brand-300 ring-1 ring-brand-500/30 md:hidden"
          >
            ☰
          </button>
        </div>
      </nav>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
