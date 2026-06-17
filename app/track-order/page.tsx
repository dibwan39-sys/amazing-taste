"use client";

import { useLanguage } from "@/components/common/LanguageProvider";
import { PageTitle } from "@/components/common/PageTitle";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { whatsAppContactUrl } from "@/lib/whatsapp";
import { brand } from "@/config/brand";

export default function TrackOrderPage() {
  const { t, isAr } = useLanguage();

  return (
    <>
      <PageTitle titleKey="track.title" />
      <div className="container-page flex justify-center py-12">
        <div className="card max-w-lg space-y-5 p-8 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#25D366]/15 text-3xl">
            💬
          </span>
          <h2 className="heading-md text-ink">
            {isAr ? "تتبع طلبك عبر واتساب" : "Track your order on WhatsApp"}
          </h2>
          <p className="text-ink-soft">
            {isAr
              ? "جميع الطلبات تتم عبر واتساب. للاطلاع على حالة طلبك أو تعديله، تواصل معنا مباشرةً وسيردّ عليك فريقنا فوراً."
              : "All orders are placed via WhatsApp. To check or update your order status, message us directly and our team will reply right away."}
          </p>

          <a
            href={whatsAppContactUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-base font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-[#1ebe5b]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {t("cart.whatsapp")}
          </a>

          <p dir="ltr" className="text-sm font-semibold text-brand-600">
            📞 {brand.contact.phone}
          </p>
        </div>
      </div>
    </>
  );
}
