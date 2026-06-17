"use client";

import Link from "next/link";
import { useLanguage } from "@/components/common/LanguageProvider";
import { Logo } from "@/components/common/Logo";
import { brand } from "@/config/brand";
import { NAV_LINKS } from "./Navbar";

export function Footer() {
  const { t, isAr } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="gradient-noir mt-20 text-white/70">
      <div className="gold-rule" />
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="lg:col-span-2">
          <Logo label={isAr ? brand.name.ar : brand.name.en} invert />
          <p className="lead mt-4 max-w-sm text-white/60">
            {isAr ? brand.tagline.ar : brand.tagline.en}
          </p>
          <a
            href={`https://wa.me/${brand.contact.whatsapp.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#1ebe5b]"
          >
            💬 {t("cart.whatsapp")}
          </a>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-brand-400">
            {t("footer.quicklinks")}
          </h3>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-brand-300">
                  {t(l.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-brand-400">
            {t("footer.contact")}
          </h3>
          <ul className="space-y-2 text-sm">
            <li>📍 {isAr ? brand.contact.serviceArea.ar : brand.contact.serviceArea.en}</li>
            <li dir="ltr">📞 {brand.contact.phone}</li>
            <li>🕒 {isAr ? brand.hours.ar : brand.hours.en}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <p className="container-page text-center text-xs text-white/50">
          © {year} {isAr ? brand.name.ar : brand.name.en}. {t("footer.rights")}.
        </p>
      </div>
    </footer>
  );
}
