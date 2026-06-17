/**
 * Central brand configuration for Amazing Taste.
 * Edit here to rebrand the whole site.
 */
export const brand = {
  name: {
    ar: "المذاق الرائع",
    en: "Amazing Taste",
  },
  tagline: {
    ar: "طعم لا يُنسى في كل قضمة",
    en: "Unforgettable flavor in every bite",
  },
  logo: "/logo/logo.png",
  favicon: "/logo/favicon.ico",
  colors: {
    primary: "#c9962a",
    accent: "#0c0c0d",
  },
  contact: {
    phone: "+91 87925 76675",
    // Works out-of-the-box; override via NEXT_PUBLIC_WHATSAPP_NUMBER if needed.
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "918792576675",
    address: {
      ar: "مطعم Amazing Taste",
      en: "Amazing Taste Restaurant",
    },
    // Delivery coverage shown in the Delivery Information section.
    serviceArea: {
      ar: "نوصّل داخل المدينة وضواحيها",
      en: "We deliver across the city and nearby areas",
    },
    // Google Maps query used for the embedded map + "open in maps" link.
    // 👉 Replace with your exact address/branch for an accurate pin.
    mapsQuery: "Amazing Taste Restaurant",
  },
  hours: {
    ar: "يومياً من 10:00 صباحاً حتى 11:00 مساءً",
    en: "Daily 10:00 AM – 11:00 PM",
  },
} as const;

export type Brand = typeof brand;
