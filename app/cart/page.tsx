import { PageTitle } from "@/components/common/PageTitle";
import { CartView } from "./CartView";

export const metadata = {
  title: "Cart · السلة",
  description: "Review your order and checkout via WhatsApp.",
};

export default function CartPage() {
  return (
    <>
      <PageTitle titleKey="cart.title" />
      <CartView />
    </>
  );
}
