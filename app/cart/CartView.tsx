"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/components/common/LanguageProvider";
import { useCart } from "@/lib/cart";
import { CartItem } from "@/components/cart/CartItem";
import { CheckoutButton, type CheckoutForm } from "@/components/cart/CheckoutButton";
import { formatPrice, cn } from "@/lib/utils";

export function CartView() {
  const { t, locale } = useLanguage();
  const { items, subtotal, clear } = useCart();
  const [form, setForm] = useState<CheckoutForm>({
    name: "",
    phone: "",
    address: "",
    notes: "",
    type: "delivery",
  });

  const set = (patch: Partial<CheckoutForm>) =>
    setForm((f) => ({ ...f, ...patch }));

  if (items.length === 0) {
    return (
      <div className="container-page grid place-items-center py-24 text-center">
        <p className="mb-4 text-6xl">🛒</p>
        <p className="mb-6 text-lg text-ink-soft">{t("cart.empty")}</p>
        <Link href="/menu" className="btn-primary">
          {t("cart.empty.cta")}
        </Link>
      </div>
    );
  }

  return (
    <div className="container-page grid gap-8 py-10 lg:grid-cols-[1fr_400px]">
      {/* Items + form */}
      <div className="space-y-8">
        <div className="card p-5">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="heading-md text-ink">{t("cart.title")}</h2>
            <button onClick={clear} className="text-sm text-red-500 hover:underline">
              {t("cart.clear")}
            </button>
          </div>
          <div className="divide-y divide-brand-100">
            {items.map((i) => (
              <CartItem key={i.productId} item={i} />
            ))}
          </div>
        </div>

        <div className="card space-y-4 p-5">
          <h2 className="heading-md text-ink">{t("checkout.title")}</h2>

          <div className="flex gap-2">
            {(["delivery", "pickup"] as const).map((type) => (
              <button
                key={type}
                onClick={() => set({ type })}
                className={cn(
                  "flex-1 rounded-xl border px-4 py-2.5 text-sm font-semibold transition",
                  form.type === type
                    ? "border-brand-500 bg-brand-500 text-white"
                    : "border-brand-200 bg-white text-ink-soft"
                )}
              >
                {type === "delivery" ? t("checkout.type.delivery") : t("checkout.type.pickup")}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <input
              className="input"
              placeholder={t("checkout.name")}
              value={form.name}
              onChange={(e) => set({ name: e.target.value })}
            />
            <input
              className="input"
              placeholder={t("checkout.phone")}
              value={form.phone}
              dir="ltr"
              onChange={(e) => set({ phone: e.target.value })}
            />
          </div>

          {form.type === "delivery" && (
            <input
              className="input"
              placeholder={t("checkout.address")}
              value={form.address}
              onChange={(e) => set({ address: e.target.value })}
            />
          )}

          <textarea
            className="input min-h-20 resize-y"
            placeholder={t("checkout.notes")}
            value={form.notes}
            onChange={(e) => set({ notes: e.target.value })}
          />
        </div>
      </div>

      {/* Summary */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="card space-y-4 p-6">
          <h2 className="heading-md text-ink">{t("cart.total")}</h2>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-soft">
                {t("cart.subtotal")} ({items.length} {t("cart.items")})
              </dt>
              <dd className="font-semibold">{formatPrice(subtotal, locale)}</dd>
            </div>
            <div className="flex justify-between border-t border-brand-100 pt-2 text-base font-extrabold">
              <dt>{t("cart.total")}</dt>
              <dd className="text-brand-600">{formatPrice(subtotal, locale)}</dd>
            </div>
          </dl>

          <CheckoutButton form={form} />

          <Link href="/menu" className="btn-ghost w-full">
            {t("cart.continue")}
          </Link>
        </div>
      </div>
    </div>
  );
}
