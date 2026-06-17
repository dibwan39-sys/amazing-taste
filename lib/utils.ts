import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Locale } from "./i18n";

/** Merge Tailwind classes safely. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a price in Indian Rupees (₹). `locale` kept for call-site compatibility. */
export function formatPrice(amount: number, _locale: Locale = "ar"): string {
  const value = Number.isInteger(amount) ? amount : amount.toFixed(2);
  return `₹${value}`;
}
