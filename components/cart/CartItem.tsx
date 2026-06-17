"use client";

import Image from "next/image";
import { useLanguage } from "@/components/common/LanguageProvider";
import { useCart, type CartItem as CartItemType } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";

export function CartItem({ item }: { item: CartItemType }) {
  const { locale, f } = useLanguage();
  const { setQty, remove } = useCart();
  const name = f(item, "name");

  return (
    <div className="flex gap-3 py-4">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-brand-50">
        {item.image ? (
          <Image src={item.image} alt={name} fill sizes="64px" className="object-cover" />
        ) : (
          <div className="grid h-full place-items-center text-xl">🍽️</div>
        )}
      </div>

      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <span className="text-sm font-semibold text-ink">{name}</span>
          <button
            onClick={() => remove(item.productId)}
            aria-label="Remove"
            className="text-ink-soft transition hover:text-red-500"
          >
            ✕
          </button>
        </div>
        <span className="text-xs text-ink-soft">
          {formatPrice(item.price, locale)}
        </span>

        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setQty(item.productId, item.quantity - 1)}
              className="grid h-7 w-7 place-items-center rounded-full bg-brand-50 text-brand-700 hover:bg-brand-100"
              aria-label="Decrease"
            >
              −
            </button>
            <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
            <button
              onClick={() => setQty(item.productId, item.quantity + 1)}
              className="grid h-7 w-7 place-items-center rounded-full bg-brand-50 text-brand-700 hover:bg-brand-100"
              aria-label="Increase"
            >
              +
            </button>
          </div>
          <span className="text-sm font-extrabold text-brand-600">
            {formatPrice(item.price * item.quantity, locale)}
          </span>
        </div>
      </div>
    </div>
  );
}
