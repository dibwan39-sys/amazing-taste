"use client";

import { useLanguage } from "@/components/common/LanguageProvider";
import { cn } from "@/lib/utils";
import type { CategoryDTO } from "@/data/menu";

export function CategoryFilter({
  categories,
  active,
  onChange,
}: {
  categories: CategoryDTO[];
  active: string;
  onChange: (slug: string) => void;
}) {
  const { t, f } = useLanguage();

  const all = [{ id: "all", slug: "all", icon: "🍽️" }];

  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
      {[...all, ...categories].map((c) => {
        const isActive = active === c.slug;
        const label = c.slug === "all" ? t("menu.all") : f(c as any, "name");
        return (
          <button
            key={c.slug}
            onClick={() => onChange(c.slug)}
            className={cn(
              "chip shrink-0 gap-1.5 border px-4 py-2 text-sm font-semibold transition",
              isActive
                ? "border-brand-500 bg-brand-500 text-white"
                : "border-brand-200 bg-white text-ink-soft hover:border-brand-300"
            )}
          >
            <span aria-hidden>{(c as any).icon}</span>
            {label}
          </button>
        );
      })}
    </div>
  );
}
