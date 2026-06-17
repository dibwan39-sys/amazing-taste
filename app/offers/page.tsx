import { PageTitle } from "@/components/common/PageTitle";
import { OfferCard } from "@/components/offers/OfferCard";
import { activeOffers } from "@/data/offers";

export const metadata = {
  title: "Offers · العروض",
  description: "Exclusive deals and combos — عروض وخصومات حصرية.",
  alternates: { canonical: "/offers" },
};

export default function OffersPage() {
  return (
    <>
      <PageTitle titleKey="section.offers.title" subtitleKey="section.offers.subtitle" />
      <div className="container-page py-10">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {activeOffers.map((o) => (
            <OfferCard key={o.id} offer={o} />
          ))}
        </div>
      </div>
    </>
  );
}
