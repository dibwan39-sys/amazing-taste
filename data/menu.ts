/**
 * Static menu data — the single source of truth for the menu.
 * Edit this file and redeploy to update the menu (no database).
 */

export type CategoryDTO = {
  id: string;
  slug: string;
  nameAr: string;
  nameEn: string;
  icon: string | null;
};

export type ProductDTO = {
  id: string;
  slug: string;
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
  price: number;
  image: string;
  calories: number | null;
  spicy: boolean;
  vegetarian: boolean;
  featured: boolean;
  available: boolean;
  categorySlug: string;
};

export const categories: CategoryDTO[] = [
  { id: "manakish", slug: "manakish", nameAr: "مناقيش", nameEn: "Manakish", icon: "🫓" },
  { id: "sfiha", slug: "sfiha", nameAr: "صفائح", nameEn: "Sfiha", icon: "🥟" },
  { id: "sausages", slug: "sausages", nameAr: "نقانق", nameEn: "Sausages", icon: "🌭" },
  { id: "steak", slug: "steak", nameAr: "ستيك", nameEn: "Steak", icon: "🥩" },
  { id: "desserts", slug: "desserts", nameAr: "حلويات", nameEn: "Desserts", icon: "🍮" },
];

const p = (
  data: Omit<ProductDTO, "spicy" | "vegetarian" | "featured" | "available" | "calories"> &
    Partial<Pick<ProductDTO, "spicy" | "vegetarian" | "featured" | "available" | "calories">>
): ProductDTO => ({
  calories: null,
  spicy: false,
  vegetarian: false,
  featured: false,
  available: true,
  ...data,
});

export const products: ProductDTO[] = [
  // مناقيش
  p({
    id: "zaatar-manakish",
    slug: "zaatar-manakish",
    nameAr: "مناقيش زعتر",
    nameEn: "Zaatar Manakish",
    descAr: "خبز طازج مخبوز يومياً ومغطى بخليط الزعتر البلدي وزيت الزيتون الفاخر ليمنحك نكهة أصيلة ومذاقاً لا يُنسى.",
    descEn: "Fresh dough baked daily, topped with premium zaatar and fine olive oil.",
    price: 8,
    image: "/menu/zaatar-manakish.png",
    calories: 320,
    vegetarian: true,
    featured: true,
    categorySlug: "manakish",
  }),
  p({
    id: "cheese-manakish",
    slug: "cheese-manakish",
    nameAr: "مناقيش جبنة",
    nameEn: "Cheese Manakish",
    descAr: "عجينة ذهبية محشوة بمزيج من الأجبان الشهية المذابة بعناية، تقدم ساخنة بطعم غني وقوام مثالي.",
    descEn: "Golden dough filled with a blend of melted cheeses, served hot.",
    price: 12,
    image: "/menu/cheese-manakish.png",
    calories: 450,
    vegetarian: true,
    featured: true,
    categorySlug: "manakish",
  }),
  p({
    id: "labneh-manakish",
    slug: "labneh-manakish",
    nameAr: "مناقيش لبنه",
    nameEn: "Labneh Manakish",
    descAr: "لبنة كريمية طازجة على خبز مخبوز بإتقان، تجمع بين النكهة الخفيفة والطعم الشرقي الأصيل.",
    descEn: "Creamy fresh labneh on perfectly baked bread, light and authentic.",
    price: 10,
    image: "/menu/labneh-manakish.png",
    calories: 380,
    vegetarian: true,
    categorySlug: "manakish",
  }),

  // صفائح
  p({
    id: "meat-sfiha",
    slug: "meat-sfiha",
    nameAr: "صفائح لحم",
    nameEn: "Meat Sfiha",
    descAr: "عجينة طرية مغطاة بخليط اللحم المتبل بالأعشاب والتوابل المختارة، مخبوزة حتى الكمال للحصول على مذاق غني وشهي.",
    descEn: "Soft dough topped with herb-seasoned meat, baked to perfection.",
    price: 14,
    image: "/menu/meat-sfiha.png",
    calories: 410,
    featured: true,
    categorySlug: "sfiha",
  }),
  p({
    id: "chicken-sfiha",
    slug: "chicken-sfiha",
    nameAr: "صفايح دجاج",
    nameEn: "Chicken Sfiha",
    descAr: "قطع دجاج طازجة متبلة بتوابل خاصة وموزعة على عجينة مخبوزة بعناية لتمنحك نكهة مميزة وخفيفة.",
    descEn: "Fresh seasoned chicken spread over carefully baked dough.",
    price: 13,
    image: "/menu/chicken-sfiha.png",
    calories: 370,
    categorySlug: "sfiha",
  }),

  // نقانق
  p({
    id: "beef-sausage",
    slug: "beef-sausage",
    nameAr: "نقانق لحم",
    nameEn: "Beef Sausage",
    descAr: "نقانق لحم مشوية بعناية حتى تصل إلى القوام المثالي، تقدم بطعم غني وعصارة شهية في كل قضمة.",
    descEn: "Beef sausages grilled to the perfect texture, rich and juicy.",
    price: 16,
    image: "/menu/beef-sausage.png",
    calories: 520,
    spicy: true,
    categorySlug: "sausages",
  }),
  p({
    id: "chicken-sausage",
    slug: "chicken-sausage",
    nameAr: "نقانق دجاج",
    nameEn: "Chicken Sausage",
    descAr: "نقانق دجاج عالية الجودة متبلة بمزيج من التوابل الخاصة، مشوية لتمنحك نكهة لذيذة وخفيفة.",
    descEn: "Premium chicken sausages seasoned with special spices and grilled.",
    price: 15,
    image: "/menu/chicken-sausage.png",
    calories: 480,
    categorySlug: "sausages",
  }),

  // ستيك
  p({
    id: "beef-steak",
    slug: "beef-steak",
    nameAr: "ستيك لحم",
    nameEn: "Beef Steak",
    descAr: "قطعة لحم فاخرة مشوية بإتقان مع تتبيلة مميزة تحافظ على طراوتها ونكهتها الغنية.",
    descEn: "Premium beef steak grilled to perfection with a signature marinade.",
    price: 45,
    image: "/menu/beef-steak.png",
    calories: 720,
    featured: true,
    categorySlug: "steak",
  }),
  p({
    id: "chicken-steak",
    slug: "chicken-steak",
    nameAr: "استيك دجاج",
    nameEn: "Chicken Steak",
    descAr: "صدر دجاج طري ومشوي بعناية مع مزيج من الأعشاب والتوابل ليقدم وجبة شهية وصحية.",
    descEn: "Tender chicken breast grilled with herbs and spices.",
    price: 38,
    image: "/menu/chicken-steak.png",
    calories: 560,
    categorySlug: "steak",
  }),

  // حلويات
  p({
    id: "dubai-luqaimat",
    slug: "dubai-luqaimat",
    nameAr: "حلى لقيمات دبي",
    nameEn: "Dubai Luqaimat",
    descAr: "لقيمات ذهبية مقرمشة من الخارج وطرية من الداخل، مغطاة بدبس التمر أو العسل ومزينة بالسمسم لمذاق إماراتي أصيل.",
    descEn: "Golden luqaimat, crispy outside and soft inside, with date syrup and sesame.",
    price: 12,
    image: "/menu/dubai-luqaimat.png",
    calories: 340,
    vegetarian: true,
    featured: true,
    categorySlug: "desserts",
  }),
  p({
    id: "balah-al-sham",
    slug: "balah-al-sham",
    nameAr: "بلح الشام",
    nameEn: "Balah Al-Sham",
    descAr: "حلوى شرقية مقرمشة ومحشوة بالكريمة اللذيذة، مغطاة بالقطر ومزينة بالفستق لتجربة حلوة لا تقاوم.",
    descEn: "Crispy oriental pastry filled with cream, soaked in syrup and topped with pistachio.",
    price: 10,
    image: "/menu/balah-al-sham.png",
    calories: 360,
    vegetarian: true,
    categorySlug: "desserts",
  }),
];

export const featuredProducts = products.filter((x) => x.featured && x.available);
