"use client";

import { useLanguage } from "@/components/common/LanguageProvider";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { brand } from "@/config/brand";

const WA_NUMBER = brand.contact.whatsapp.replace(/\D/g, "");
const WHATSAPP_URL = `https://wa.me/${WA_NUMBER}`;
const MAPS_QUERY = encodeURIComponent(brand.contact.mapsQuery);
const MAPS_EMBED = `https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`;
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;

export default function DeliveryPage() {
  const { isAr } = useLanguage();

  const c = {
    title: isAr ? "التوصيل والطلبات" : "Delivery & Orders",
    desc: isAr
      ? "اطلب وجبتك المفضلة بسهولة عبر واتساب، وسيتم التواصل معك لتأكيد الطلب وتفاصيل التوصيل."
      : "Order your favorite meal easily via WhatsApp, and we'll contact you to confirm your order and delivery details.",
    button: isAr ? "اطلب عبر واتساب" : "Order via WhatsApp",
  };

  const info = [
    {
      icon: "💬",
      label: isAr ? "رقم الواتساب" : "WhatsApp Number",
      value: brand.contact.phone,
      ltr: true,
    },
    {
      icon: "🕒",
      label: isAr ? "أوقات التوصيل" : "Delivery Hours",
      value: isAr ? brand.hours.ar : brand.hours.en,
    },
    {
      icon: "📍",
      label: isAr ? "نطاق الخدمة" : "Service Area",
      value: isAr ? brand.contact.serviceArea.ar : brand.contact.serviceArea.en,
    },
    {
      icon: "🗺️",
      label: isAr ? "الموقع" : "Location",
      value: isAr ? "افتح في خرائط Google" : "Open in Google Maps",
      href: MAPS_LINK,
    },
  ];

  return (
    <section className="gradient-noir relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 start-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />

      <div className="container-page relative py-20 text-white">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-brand-300 backdrop-blur">
            🛵 {isAr ? "معلومات التوصيل" : "Delivery Information"}
          </span>
          <h1 className="heading-lg max-w-2xl text-gold-foil">{c.title}</h1>
          <div className="gold-rule mt-5" />
          <p className="lead mt-6 max-w-xl text-white/80">{c.desc}</p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-8 py-4 text-lg font-extrabold text-white shadow-soft ring-4 ring-[#25D366]/25 transition duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#1ebe5b] hover:shadow-gold"
          >
            <WhatsAppIcon className="h-7 w-7 transition group-hover:rotate-6" />
            {c.button}
          </a>
        </div>

        {/* Info grid */}
        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {info.map((item) => {
            const inner = (
              <>
                <div className="text-2xl">{item.icon}</div>
                <div className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-400">
                  {item.label}
                </div>
                <div className="mt-1 text-sm text-white/90" dir={item.ltr ? "ltr" : undefined}>
                  {item.value}
                </div>
              </>
            );
            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur transition hover:border-brand-400/50 hover:bg-white/10"
              >
                {inner}
              </a>
            ) : (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur"
              >
                {inner}
              </div>
            );
          })}
        </div>

        {/* Google Maps */}
        <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl border border-white/10 shadow-soft">
          <iframe
            title={isAr ? "موقع المطعم على الخريطة" : "Restaurant location map"}
            src={MAPS_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[320px] w-full"
          />
        </div>
      </div>
    </section>
  );
}
