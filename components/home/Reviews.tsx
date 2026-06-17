"use client";

import { useLanguage } from "@/components/common/LanguageProvider";
import { SectionTitle } from "@/components/common/SectionTitle";
import { ReviewCard } from "@/components/reviews/ReviewCard";
import type { ReviewDTO } from "@/data/reviews";

export function Reviews({ reviews }: { reviews: ReviewDTO[] }) {
  const { t } = useLanguage();
  if (reviews.length === 0) return null;

  return (
    <section className="container-page py-16">
      <SectionTitle
        title={t("section.reviews.title")}
        subtitle={t("section.reviews.subtitle")}
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {reviews.slice(0, 4).map((r) => (
          <ReviewCard key={r.id} review={r} />
        ))}
      </div>
    </section>
  );
}
