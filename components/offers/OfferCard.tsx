"use client";

import Image from "next/image";
import { useLanguage } from "@/components/common/LanguageProvider";
import { Badge } from "@/components/common/Badge";
import type { OfferDTO } from "@/data/offers";

export function OfferCard({ offer }: { offer: OfferDTO }) {
  const { f } = useLanguage();
  const title = f(offer, "title");
  const desc = f(offer, "desc");
  const badge = f(offer, "badge");

  return (
    <article className="card card-lift group relative flex flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden bg-brand-50">
        {offer.image ? (
          <Image
            src={offer.image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center text-4xl">🎉</div>
        )}
        <div className="gradient-hero absolute inset-0" />
        {offer.discountPct != null && (
          <span className="absolute end-3 top-3 grid h-14 w-14 place-items-center rounded-full bg-brand-500 text-sm font-extrabold text-white shadow-soft">
            -{offer.discountPct}%
          </span>
        )}
        <div className="absolute inset-x-4 bottom-4 text-white">
          {badge && (
            <Badge tone="accent" className="mb-2">
              {badge}
            </Badge>
          )}
          <h3 className="text-xl font-extrabold drop-shadow">{title}</h3>
        </div>
      </div>
      <div className="p-4">
        <p className="text-sm text-ink-soft">{desc}</p>
      </div>
    </article>
  );
}
