"use client";

import { useLanguage } from "@/components/common/LanguageProvider";
import type { ReviewDTO } from "@/data/reviews";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-brand-400" aria-label={`${rating}/5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < rating ? "" : "opacity-25"}>
          ★
        </span>
      ))}
    </div>
  );
}

export function ReviewCard({ review }: { review: ReviewDTO }) {
  const { f } = useLanguage();
  const comment = f(review, "comment");
  const initial = review.name.charAt(0).toUpperCase();

  return (
    <article className="card card-lift flex h-full flex-col p-6">
      <Stars rating={review.rating} />
      <p className="mt-3 flex-1 text-ink-soft">“{comment}”</p>
      <div className="mt-4 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-100 font-bold text-brand-700">
          {initial}
        </span>
        <span className="font-semibold text-ink">{review.name}</span>
      </div>
    </article>
  );
}
