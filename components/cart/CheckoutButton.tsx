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

export function CheckoutButton({ form }: { form: CheckoutForm }) {
  const { t, isAr } = useLanguage();
  const { items, clear, closeCart } = useCart();
  const router = useRouter();
  const [phase, setPhase] = useState<"idle" | "loading" | "success">("idle");
  const [error, setError] = useState<string | null>(null);

  function validate(): string | null {
    if (items.length === 0)
      return isAr ? "السلة فارغة" : "Your cart is empty";
    if (!form.name.trim())
      return isAr ? "يرجى إدخال الاسم" : "Please enter your name";
    if (!form.phone.trim())
      return isAr ? "يرجى إدخال رقم الجوال" : "Please enter your phone number";
    if (form.type === "delivery" && !form.address.trim())
      return isAr ? "يرجى إدخال عنوان التوصيل" : "Please enter a delivery address";
    return null;
  }

  function handleCheckout() {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setPhase("loading");

    try {
      const url = buildWhatsAppUrl(buildOrderMessage(items, form));
      // brief loading → success animation → open WhatsApp
      setTimeout(() => {
        setPhase("success");
        setTimeout(() => {
          const win = window.open(url, "_blank");
          if (!win) window.location.href = url; // popup blocked → same-tab fallback
          clear();
          closeCart();
          setPhase("idle");
          router.push("/");
        }, 1200);
      }, 400);
    } catch {
      setPhase("idle");
      setError(isAr ? "حدث خطأ، حاول مجدداً" : "Something went wrong, please try again");
    }
  }

  return (
    <>
      <button
        onClick={handleCheckout}
        disabled={items.length === 0 || phase !== "idle"}
        className="btn-primary w-full text-base"
      >
        <WhatsAppIcon className="h-5 w-5" />
        {phase === "loading"
          ? isAr
            ? "جارٍ التحضير..."
            : "Preparing..."
          : t("checkout.submit")}
      </button>

      {error && (
        <p role="alert" className="mt-2 text-center text-sm font-semibold text-red-500">
          {error}
        </p>
      )}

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
