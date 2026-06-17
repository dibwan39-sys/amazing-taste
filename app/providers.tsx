"use client";

import { LanguageProvider } from "@/components/common/LanguageProvider";
import { CartProvider } from "@/lib/cart";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import type { Locale } from "@/lib/i18n";

export function Providers({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: React.ReactNode;
}) {
  return (
    <LanguageProvider initialLocale={initialLocale}>
      <CartProvider>
        {children}
        <CartDrawer />
        <FloatingWhatsApp />
      </CartProvider>
    </LanguageProvider>
  );
}
