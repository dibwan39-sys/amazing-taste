"use client";

import Link from "next/link";
import { useLanguage } from "@/components/common/LanguageProvider";
import { useCart } from "@/lib/cart";
import { formatPrice, cn } from "@/lib/utils";
import { CartItem } from "./CartItem";
import { CheckoutButton } from "./CheckoutButton";

export function CartDrawer() {
  const { t, locale } = useLanguage();
  const { items, subtotal, count, isOpen, closeCart, clear } = useCart();

  return (
    <div
      className={cn(
        "fixed inset-0 z-50",
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      )}
      aria-hidden={!isOpen}
    >
      <div
        onClick={closeCart}
        className={cn(
          "absolute inset-0 bg-ink/40 transition-opacity",
          isOpen ? "opacity-100" : "opacity-0"
        )}
      />
      <aside
        className={cn(
          "absolute inset-y-0 end-0 flex w-full max-w-md flex-col bg-cream shadow-soft transition-transform",
          isOpen ? "translate-x-0" : "translate-x-full rtl:-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-brand-100 p-5">
          <h2 className="text-lg font-extrabold text-ink">
            {t("cart.title")}{" "}
            {count > 0 && (
              <span className="text-sm font-normal text-ink-soft">
                ({count} {t("cart.items")})
              </span>
            )}
          </h2>
          <button
            onClick={closeCart}
            aria-label="Close"
            className="grid h-9 w-9 place-items-center rounded-full bg-brand-50 text-brand-700"
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <div className="grid h-full place-items-center text-center text-ink-soft">
              <div>
                <p className="mb-4 text-5xl">🛒</p>
                <p className="mb-4">{t("cart.empty")}</p>
                <Link href="/menu" onClick={closeCart} className="btn-primary">
                  {t("cart.empty.cta")}
                </Link>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-brand-100">
              {items.map((i) => (
                <CartItem key={i.productId} item={i} />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="space-y-3 border-t border-brand-100 p-5">
            <div className="flex items-center justify-between text-base font-extrabold">
              <span>{t("cart.subtotal")}</span>
              <span className="text-brand-600">
                {formatPrice(subtotal, locale)}
              </span>
            </div>
            {/* Confirm goes straight to WhatsApp */}
            <CheckoutButton
              form={{ name: "", phone: "", address: "", notes: "", type: "pickup" }}
            />
            <div className="flex items-center justify-between text-sm">
              <button onClick={clear} className="text-red-500 hover:underline">
                {t("cart.clear")}
              </button>
              <Link href="/cart" onClick={closeCart} className="text-ink-soft hover:underline">
                {t("nav.cart")}
              </Link>
              <button onClick={closeCart} className="text-ink-soft hover:underline">
                {t("cart.continue")}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
