"use client";

import { useLanguage } from "@/components/common/LanguageProvider";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";

const WHATSAPP_URL = "https://wa.me/918792576675";
const PHONE_DISPLAY = "+91 87925 76675";

export default function DeliveryPage() {
  const { isAr } = useLanguage();

  const c = {
    title: isAr ? "التوصيل والطلبات" : "Delivery & Orders",
    desc: isAr
      ? "اطلب وجبتك المفضلة بسهولة عبر واتساب، وسيتم التواصل معك لتأكيد الطلب وتفاصيل التوصيل."
      : "Order your favorite meal easily via WhatsApp, and we'll contact you to confirm your order and delivery details.",
    button: isAr ? "اطلب عبر واتساب" : "Order via WhatsApp",
    hoursLabel: isAr ? "أوقات استقبال الطلبات" : "Order hours",
    hours: isAr
      ? "يومياً من 10:00 صباحاً حتى 11:00 مساءً"
      : "Daily from 10:00 AM to 11:00 PM",
  };

  return (
    <section className="gradient-noir relative overflow-hidden">
      {/* soft gold glow accents */}
      <div className="pointer-events-none absolute -top-24 start-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />

      <div className="container-page relative flex min-h-[78vh] flex-col items-center justify-center py-20 text-center text-white">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-brand-300 backdrop-blur">
          🛵 {isAr ? "خدمة التوصيل" : "Delivery service"}
        </span>

        <h1 className="heading-lg max-w-2xl text-gold-foil">{c.title}</h1>
        <div className="gold-rule mt-5" />

        <p className="lead mt-6 max-w-xl text-white/80">{c.desc}</p>

        {/* Prominent green WhatsApp button */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-8 py-4 text-lg font-extrabold text-white shadow-soft ring-4 ring-[#25D366]/25 transition duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#1ebe5b] hover:shadow-gold"
        >
          <WhatsAppIcon className="h-7 w-7 transition group-hover:rotate-6" />
          {c.button}
        </a>

        {/* Phone number below the button */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          dir="ltr"
          className="mt-5 inline-flex items-center gap-2 text-lg font-bold text-brand-300 transition hover:text-brand-200"
        >
          <span aria-hidden>📞</span>
          {PHONE_DISPLAY}
        </a>

        {/* Optional order hours note */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">
            {c.hoursLabel}
          </p>
          <p className="mt-1 text-sm text-white/85">🕒 {c.hours}</p>
        </div>
      </div>
    </section>
  );
}
