"use client";

import { useLanguage } from "./LanguageProvider";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsAppContactUrl } from "@/lib/whatsapp";

/** Persistent floating WhatsApp button, shown on every page. */
export function FloatingWhatsApp() {
  const { t } = useLanguage();
  return (
    <a
      href={whatsAppContactUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("cart.whatsapp")}
      className="group fixed bottom-5 end-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-soft ring-4 ring-[#25D366]/25 transition hover:scale-105 hover:bg-[#1ebe5b]"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden text-sm font-bold sm:inline">{t("cart.whatsapp")}</span>
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40 group-hover:hidden" />
    </a>
  );
}
