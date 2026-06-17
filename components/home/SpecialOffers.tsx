"use client";

import Link from "next/link";
import { useLanguage } from "@/components/common/LanguageProvider";
import { SectionTitle } from "@/components/common/SectionTitle";
import { OfferCard } from "@/components/offers/OfferCard";
import type { OfferDTO } from "@/data/offers";

export function SpecialOffers({ offers }: { offers: OfferDTO[] }) {
  const { t } = useLanguage();
  if (offers.length === 0) return null;

  return (
    <section className="gradient-warm py-16">
      <div className="container-page">
        <SectionTitle
          title={t("section.offers.title")}
          subtitle={t("section.offers.subtitle")}
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {offers.slice(0, 3).map((o) => (
            <OfferCard key={o.id} offer={o} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/offers" className="btn-outline">
            {t("common.viewall")} →
          </Link>
        </div>
      </div>
    </section>
  );
}
