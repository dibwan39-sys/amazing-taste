/** Static restaurant content not stored in the database. */
import { brand } from "@/config/brand";

export const restaurant = {
  ...brand,
  about: {
    ar: "نقدّم في المذاق الرائع ألذ الأطباق المحضّرة بمكونات طازجة يومياً، في أجواء عائلية دافئة. هدفنا أن نمنحك تجربة طعام لا تُنسى في كل زيارة.",
    en: "At Amazing Taste we serve the most delicious dishes prepared with fresh ingredients daily, in a warm family atmosphere. Our goal is an unforgettable dining experience on every visit.",
  },
  stats: [
    { value: "10K+", labelAr: "عميل سعيد", labelEn: "Happy Customers" },
    { value: "50+", labelAr: "طبق مميز", labelEn: "Signature Dishes" },
    { value: "4.9", labelAr: "تقييم العملاء", labelEn: "Customer Rating" },
    { value: "30", labelAr: "دقيقة للتوصيل", labelEn: "Min Delivery" },
  ],
};
