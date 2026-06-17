"use client";

import Image from "next/image";
import { useLanguage } from "@/components/common/LanguageProvider";
import { Badge } from "@/components/common/Badge";
import { CartIcon } from "@/components/common/CartIcon";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";
import type { ProductDTO } from "@/data/menu";

export function MenuCard({ product }: { product: ProductDTO }) {
  const { t, locale, f } = useLanguage();
  const { add } = useCart();

  const name = f(product, "name");
  const desc = f(product, "desc");

  return (
    <article className="card card-lift group flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-50">
        {product.image ? (
          <Image
            src={product.image}
            alt={name}
            fill
            loading="lazy"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center text-4xl">🍽️</div>
        )}

        {/* Brand watermark — bottom-left, subtle and professional */}
        <span className="pointer-events-none absolute bottom-2 left-2 z-10 inline-flex items-center rounded-md bg-noir/45 p-1 backdrop-blur-sm ring-1 ring-white/15">
          <Image
            src="/logo/logo.png"
            alt=""
            width={28}
            height={28}
            aria-hidden
            className="h-6 w-6 object-contain opacity-90"
          />
        </span>

        <div className="absolute start-3 top-3 flex flex-wrap gap-1.5">
          {product.featured && <Badge tone="brand">★ {t("badge.featured")}</Badge>}
          {product.spicy && <Badge tone="spicy">🌶️ {t("badge.spicy")}</Badge>}
          {product.vegetarian && <Badge tone="veg">🌱 {t("badge.veg")}</Badge>}
        </div>
        {!product.available && (
          <div className="absolute inset-0 grid place-items-center bg-ink/50 text-sm font-bold text-white">
            {t("menu.unavailable")}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-bold text-ink">{name}</h3>
          <span className="shrink-0 font-extrabold text-brand-600">
            {formatPrice(product.price, locale)}
          </span>
        </div>
        {desc && (
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{desc}</p>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          {product.calories != null && (
            <span className="text-xs text-ink-soft">
              🔥 {product.calories} {t("badge.calories")}
            </span>
          )}
          <button
            disabled={!product.available}
            onClick={() =>
              add({
                productId: product.id,
                slug: product.slug,
                nameAr: product.nameAr,
                nameEn: product.nameEn,
                price: product.price,
                image: product.image,
              })
            }
            className="btn-primary ms-auto text-xs"
          >
            <CartIcon className="h-4 w-4" />
            {t("menu.order")}
          </button>
        </div>
      </div>
    </article>
  );
}
