import { PageTitle } from "@/components/common/PageTitle";
import { MenuView } from "@/components/menu/MenuView";
import { categories, products } from "@/data/menu";

export const metadata = {
  title: "Menu · المنيو",
  description: "Manakish, sfiha, sausages, steak and desserts — مناقيش وصفائح ونقانق وستيك وحلويات.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <PageTitle titleKey="menu.title" />
      <div className="container-page py-10">
        <MenuView categories={categories} products={products} />
      </div>
    </>
  );
}
