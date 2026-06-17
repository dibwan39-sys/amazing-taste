/** Static offers data. Edit + redeploy to change promotions. */

export type OfferDTO = {
  id: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  image: string;
  discountPct: number | null;
  badgeAr: string | null;
  badgeEn: string | null;
  active: boolean;
};

const u = (q: string) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=900&q=80`;

export const offers: OfferDTO[] = [
  {
    id: "breakfast-platter",
    titleAr: "صحن الإفطار",
    titleEn: "Breakfast Platter",
    descAr: "٤ مناقيش متنوعة + لبنة + شاي للعائلة",
    descEn: "4 assorted manakish + labneh + tea for the family",
    image: u("photo-1565299624946-b28f40a0ae38"),
    discountPct: 25,
    badgeAr: "الأكثر طلباً",
    badgeEn: "Best Seller",
    active: true,
  },
  {
    id: "pastry-deal",
    titleAr: "عرض المعجنات",
    titleEn: "Pastry Deal",
    descAr: "اشترِ ٣ صفائح واحصل على الرابعة مجاناً",
    descEn: "Buy 3 sfiha and get the fourth free",
    image: u("photo-1541592106381-b31e9677c0e5"),
    discountPct: 25,
    badgeAr: "لفترة محدودة",
    badgeEn: "Limited Time",
    active: true,
  },
  {
    id: "steak-night",
    titleAr: "ليلة الستيك",
    titleEn: "Steak Night",
    descAr: "ستيك لحم أو دجاج بخصم خاص كل خميس",
    descEn: "Beef or chicken steak at a special discount every Thursday",
    image: u("photo-1600891964092-4316c288032e"),
    discountPct: 20,
    badgeAr: "جديد",
    badgeEn: "New",
    active: true,
  },
];

export const activeOffers = offers.filter((o) => o.active);
