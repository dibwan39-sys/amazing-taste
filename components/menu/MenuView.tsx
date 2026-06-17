"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/components/common/LanguageProvider";
import { MenuCard } from "./MenuCard";
import { CategoryFilter } from "./CategoryFilter";
import { MenuSearch } from "./MenuSearch";
import type { CategoryDTO, ProductDTO } from "@/data/menu";

export function MenuView({
  categories,
  products,
}: {
  categories: CategoryDTO[];
  products: ProductDTO[];
}) {
  const { t } = useLanguage();
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchCat = category === "all" || p.categorySlug === category;
      const matchQuery =
        !q ||
        p.nameAr.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.descAr.toLowerCase().includes(q) ||
        p.descEn.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [products, category, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <CategoryFilter
          categories={categories}
          active={category}
          onChange={setCategory}
        />
        <div className="lg:w-72">
          <MenuSearch value={query} onChange={setQuery} />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card grid place-items-center py-20 text-center text-ink-soft">
          <span className="mb-2 text-4xl">🤷</span>
          {t("menu.empty")}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <MenuCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
