"use client";

import { useLanguage } from "./LanguageProvider";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, toggle } = useLanguage();
  return (
    <button
      onClick={toggle}
      aria-label="Switch language"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-brand-500/40 bg-white/5 px-3 py-1.5 text-sm font-semibold text-brand-300 transition hover:bg-brand-500/15",
        className
      )}
    >
      <span aria-hidden>🌐</span>
      {locale === "ar" ? "EN" : "ع"}
    </button>
  );
}
