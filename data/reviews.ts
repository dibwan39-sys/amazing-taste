/** Static customer reviews. Edit + redeploy to change. */

export type ReviewDTO = {
  id: string;
  name: string;
  rating: number;
  commentAr: string;
  commentEn: string;
};

export const reviews: ReviewDTO[] = [
  {
    id: "r1",
    name: "Ahmed Al-Salem",
    rating: 5,
    commentAr: "منقوشة الزعتر هنا الأفضل! العجينة طازجة والزعتر أصلي.",
    commentEn: "The zaatar manakish here is the best! Fresh dough and authentic zaatar.",
  },
  {
    id: "r2",
    name: "Sara M.",
    rating: 5,
    commentAr: "صفيحة اللحم لذيذة جداً والبهارات متوازنة. أنصح بها بشدة.",
    commentEn: "The meat sfiha is delicious and perfectly spiced. Highly recommend.",
  },
  {
    id: "r3",
    name: "Khalid",
    rating: 4,
    commentAr: "مكان رائع للفطور العائلي، الأسعار معقولة والجودة ممتازة.",
    commentEn: "Great spot for family breakfast, reasonable prices and excellent quality.",
  },
  {
    id: "r4",
    name: "Layla H.",
    rating: 5,
    commentAr: "لقيمات دبي لا تُقاوم! مقرمشة من الخارج وطرية من الداخل.",
    commentEn: "The Dubai luqaimat is irresistible! Crispy outside, soft inside.",
  },
];
