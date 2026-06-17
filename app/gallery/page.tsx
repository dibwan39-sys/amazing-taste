import { PageTitle } from "@/components/common/PageTitle";
import { Gallery } from "@/components/home/Gallery";
import { galleryImages } from "@/data/gallery";

export const metadata = {
  title: "Gallery · المعرض",
  description: "A premium visual showcase of Amazing Taste dishes — معرض صور أطباق المذاق الرائع.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageTitle titleKey="section.gallery.title" subtitleKey="section.gallery.subtitle" />
      <Gallery images={galleryImages} showHeader={false} />
    </>
  );
}
