"use client";

import Link from "next/link";
import { useLanguage } from "@/components/common/LanguageProvider";
import { SectionTitle } from "@/components/common/SectionTitle";
import { MenuCard } from "@/components/menu/MenuCard";
import type { ProductDTO } from "@/data/menu";

export function FeaturedProducts({ products }: { products: ProductDTO[] }) {
  const { t } = useLanguage();
  if (products.length === 0) return null;

  return (
    <section className="container-page py-16">
      <SectionTitle
        title={t("section.featured.title")}
        subtitle={t("section.featured.subtitle")}
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {products.slice(0, 4).map((p) => (
          <MenuCard key={p.id} product={p} />
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link href="/menu" className="btn-outline">
          {t("common.viewall")} →
        </Link>
      </div>
    </section>
  );
}
