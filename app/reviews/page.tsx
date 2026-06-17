import { PageTitle } from "@/components/common/PageTitle";
import { ReviewCard } from "@/components/reviews/ReviewCard";
import { reviews } from "@/data/reviews";

export const metadata = {
  title: "Reviews · التقييمات",
  description: "What our guests say — آراء عملائنا وتقييماتهم.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <PageTitle titleKey="section.reviews.title" subtitleKey="section.reviews.subtitle" />
      <div className="container-page py-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <ReviewCard key={r.id} review={r} />
          ))}
        </div>
      </div>
    </>
  );
}
