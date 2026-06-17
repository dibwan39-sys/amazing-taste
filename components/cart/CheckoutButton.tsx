"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/common/LanguageProvider";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { useCart } from "@/lib/cart";
import { buildOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export type CheckoutForm = {
  name: string;
  phone: string;
  address: string;
  notes: string;
  type: "delivery" | "pickup";
};

export function CheckoutButton(_props?: { form?: CheckoutForm }) {
  const { t } = useLanguage();
  const { items, clear, closeCart } = useCart();
  const router = useRouter();
  const [phase, setPhase] = useState<"idle" | "success">("idle");

  function handleCheckout() {
    if (items.length === 0) return;

    // Build the order message and open WhatsApp — the only order channel.
    const url = buildWhatsAppUrl(buildOrderMessage(items));

    setPhase("success");
    setTimeout(() => {
      window.open(url, "_blank");
      clear();
      closeCart();
      setPhase("idle");
      router.push("/");
    }, 1300);
  }

  return (
    <>
      <button
        onClick={handleCheckout}
        disabled={items.length === 0 || phase === "success"}
        className="btn-primary w-full text-base"
      >
        <WhatsAppIcon className="h-5 w-5" />
        {t("checkout.submit")}
      </button>

      {phase === "success" && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-noir/70 backdrop-blur-sm">
          <div className="animate-fade-up flex flex-col items-center gap-4 rounded-3xl bg-white px-10 py-12 text-center shadow-soft">
            <span className="grid h-20 w-20 animate-float place-items-center rounded-full bg-[#25D366] text-4xl text-white shadow-gold">
              ✓
            </span>
            <p className="heading-md text-ink">{t("checkout.success")}</p>
            <p className="flex items-center gap-2 text-sm text-ink-soft">
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              {t("checkout.redirect")}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
