import { Hero } from "@/components/home/Hero";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { SpecialOffers } from "@/components/home/SpecialOffers";
import { Reviews } from "@/components/home/Reviews";
import { Gallery } from "@/components/home/Gallery";
import { featuredProducts } from "@/data/menu";
import { activeOffers } from "@/data/offers";
import { reviews } from "@/data/reviews";
import { galleryImages } from "@/data/gallery";
import { brand } from "@/config/brand";

export default function HomePage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: brand.name.en,
    alternateName: brand.name.ar,
    description: brand.tagline.en,
    servesCuisine: ["Middle Eastern", "Levantine"],
    url: siteUrl,
    telephone: brand.contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: brand.contact.address.en,
      addressCountry: "IN",
    },
    priceRange: "₹₹",
    menu: `${siteUrl}/menu`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <FeaturedProducts products={featuredProducts} />
      <SpecialOffers offers={activeOffers} />
      <Gallery images={galleryImages} limit={5} />
      <Reviews reviews={reviews} />
    </>
  );
}
