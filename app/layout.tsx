import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import "@/styles/globals.css";
import { Providers } from "./providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { brand } from "@/config/brand";
import { defaultLocale, dir, type Locale } from "@/lib/i18n";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${brand.name.en} · ${brand.name.ar}`,
    template: `%s · ${brand.name.en}`,
  },
  description: `${brand.tagline.en} — ${brand.tagline.ar}`,
  keywords: [
    "Amazing Taste",
    "مناقيش",
    "صفائح",
    "manakish",
    "restaurant Riyadh",
    "مطعم",
  ],
  applicationName: brand.name.en,
  icons: { icon: brand.favicon },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: brand.name.en,
    title: `${brand.name.en} · ${brand.name.ar}`,
    description: brand.tagline.en,
    url: siteUrl,
    locale: "ar_SA",
    images: [
      { url: "/menu/cheese-manakish.png", width: 1200, height: 800, alt: brand.name.en },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name.en} · ${brand.name.ar}`,
    description: brand.tagline.en,
    images: ["/menu/cheese-manakish.png"],
  },
};

export const viewport: Viewport = {
  themeColor: brand.colors.primary,
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieLocale = (await cookies()).get("at_locale")?.value;
  const locale: Locale =
    cookieLocale === "en" || cookieLocale === "ar"
      ? (cookieLocale as Locale)
      : defaultLocale;

  return (
    <html lang={locale} dir={dir(locale)}>
      <body className="flex min-h-screen flex-col">
        <Providers initialLocale={locale}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
