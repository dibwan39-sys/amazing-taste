import type { CartItem } from "./cart";
import { brand } from "@/config/brand";

export type OrderCustomer = {
  name: string;
  phone: string;
  address: string;
  notes: string;
  type: "delivery" | "pickup";
};

/**
 * Build the WhatsApp order message. Includes product names, quantities,
 * individual prices, line totals, grand total, and customer information.
 */
export function buildOrderMessage(
  items: CartItem[],
  customer: OrderCustomer
): string {
  const lines: string[] = ["🍽️ مطعم Amazing Taste", "", "📋 تفاصيل الطلب:", ""];

  let total = 0;
  for (const item of items) {
    const lineTotal = item.price * item.quantity;
    total += lineTotal;
    lines.push(`• ${item.nameAr}`);
    lines.push(`  الكمية: ${item.quantity}`);
    lines.push(`  السعر: ₹${item.price}`);
    lines.push(`  الإجمالي للصنف: ₹${lineTotal}`);
    lines.push("");
  }

  lines.push(`💰 الإجمالي الكلي: ₹${total}`);
  lines.push("");
  lines.push("👤 بيانات العميل:");
  lines.push(`الاسم: ${customer.name}`);
  lines.push(`الجوال: ${customer.phone}`);
  lines.push(`نوع الطلب: ${customer.type === "delivery" ? "توصيل 🛵" : "استلام 🏪"}`);
  if (customer.type === "delivery" && customer.address.trim()) {
    lines.push(`العنوان: ${customer.address}`);
  }
  if (customer.notes.trim()) {
    lines.push(`ملاحظات: ${customer.notes}`);
  }
  lines.push("");
  lines.push("✅ يرجى تأكيد الطلب.");

  return lines.join("\n");
}

/** Build a wa.me click-to-chat URL, e.g. https://wa.me/918792576675?text=... */
export function buildWhatsAppUrl(message: string, phone?: string): string {
  const number = (phone ?? brand.contact.whatsapp).replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** A plain greeting link for the floating button / contact section. */
export function whatsAppContactUrl(): string {
  const number = brand.contact.whatsapp.replace(/\D/g, "");
  const greeting = "مرحباً! أرغب بالاستفسار عن مطعم Amazing Taste 🍽️";
  return `https://wa.me/${number}?text=${encodeURIComponent(greeting)}`;
}
