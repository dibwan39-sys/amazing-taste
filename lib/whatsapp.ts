import type { CartItem } from "./cart";
import { brand } from "@/config/brand";

/**
 * Build the WhatsApp order message in the exact required format:
 *
 *   مطعم Amazing Taste
 *
 *   تفاصيل الطلب:
 *
 *   اسم المنتج: ...
 *   الكمية: ...
 *   السعر: ₹...
 *   (repeated per product)
 *
 *   الإجمالي:
 *   ₹{total}
 *
 *   يرجى تأكيد الطلب.
 */
export function buildOrderMessage(items: CartItem[]): string {
  const lines: string[] = ["مطعم Amazing Taste", "", "تفاصيل الطلب:", ""];

  let total = 0;
  for (const item of items) {
    total += item.price * item.quantity;
    lines.push(`اسم المنتج: ${item.nameAr}`);
    lines.push(`الكمية: ${item.quantity}`);
    lines.push(`السعر: ₹${item.price}`);
    lines.push("");
  }

  lines.push("الإجمالي:");
  lines.push(`₹${total}`);
  lines.push("");
  lines.push("يرجى تأكيد الطلب.");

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
