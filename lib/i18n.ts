export type Locale = "ar" | "en";

export const locales: Locale[] = ["ar", "en"];
export const defaultLocale: Locale = "ar";

export const dir = (locale: Locale): "rtl" | "ltr" =>
  locale === "ar" ? "rtl" : "ltr";

/** Pick the localized value from a bilingual record. */
export function pick<T>(locale: Locale, ar: T, en: T): T {
  return locale === "ar" ? ar : en;
}

/** Pick a localized field from an object that has `${field}Ar` / `${field}En`. */
export function field<O extends Record<string, any>>(
  obj: O,
  base: string,
  locale: Locale
): string {
  const key = base + (locale === "ar" ? "Ar" : "En");
  return (obj[key] ?? "") as string;
}

type Dict = Record<string, { ar: string; en: string }>;

export const dict = {
  // nav
  "nav.home": { ar: "الرئيسية", en: "Home" },
  "nav.menu": { ar: "المنيو", en: "Menu" },
  "nav.offers": { ar: "العروض", en: "Offers" },
  "nav.reviews": { ar: "التقييمات", en: "Reviews" },
  "nav.gallery": { ar: "المعرض", en: "Gallery" },
  "nav.contact": { ar: "تواصل معنا", en: "Contact" },
  "nav.cart": { ar: "السلة", en: "Cart" },
  "nav.track": { ar: "تتبع الطلب", en: "Track Order" },

  // hero
  "hero.cta.menu": { ar: "تصفح القائمة", en: "Browse Menu" },
  "hero.cta.order": { ar: "اطلب الآن", en: "Order Now" },

  // sections
  "section.featured.title": { ar: "الأطباق المميزة", en: "Featured Dishes" },
  "section.featured.subtitle": {
    ar: "أشهر أطباقنا التي يحبها عملاؤنا",
    en: "Our most loved dishes",
  },
  "section.offers.title": { ar: "عروض خاصة", en: "Special Offers" },
  "section.offers.subtitle": {
    ar: "وفر أكثر مع عروضنا الحصرية",
    en: "Save more with our exclusive deals",
  },
  "section.reviews.title": { ar: "آراء عملائنا", en: "What Our Customers Say" },
  "section.reviews.subtitle": {
    ar: "تجارب حقيقية من زوارنا",
    en: "Real experiences from our guests",
  },
  "section.gallery.title": { ar: "معرض الصور", en: "Gallery" },
  "section.gallery.subtitle": {
    ar: "لمحة فاخرة من أطباقنا وأجوائنا",
    en: "A premium glimpse of our dishes and atmosphere",
  },

  // menu
  "menu.title": { ar: "المنيو", en: "Our Menu" },
  "menu.search": { ar: "ابحث عن طبق...", en: "Search dishes..." },
  "menu.all": { ar: "الكل", en: "All" },
  "menu.empty": { ar: "لا توجد أطباق مطابقة", en: "No matching dishes" },
  "menu.add": { ar: "أضف للسلة", en: "Add to Cart" },
  "menu.order": { ar: "اطلب الآن", en: "Order Now" },
  "menu.unavailable": { ar: "غير متوفر", en: "Unavailable" },

  // badges
  "badge.spicy": { ar: "حار", en: "Spicy" },
  "badge.veg": { ar: "نباتي", en: "Veg" },
  "badge.featured": { ar: "مميز", en: "Featured" },
  "badge.calories": { ar: "سعرة", en: "kcal" },

  // cart
  "cart.title": { ar: "سلة المشتريات", en: "Your Cart" },
  "cart.empty": { ar: "السلة فارغة", en: "Your cart is empty" },
  "cart.whatsapp": { ar: "تواصل عبر واتساب", en: "Chat on WhatsApp" },
  "checkout.success": { ar: "تم إنشاء طلبك!", en: "Order created!" },
  "checkout.redirect": { ar: "جارٍ تحويلك إلى واتساب...", en: "Redirecting to WhatsApp..." },
  "cart.empty.cta": { ar: "تصفح القائمة", en: "Browse the menu" },
  "cart.subtotal": { ar: "المجموع الفرعي", en: "Subtotal" },
  "cart.delivery": { ar: "رسوم التوصيل", en: "Delivery fee" },
  "cart.total": { ar: "الإجمالي", en: "Total" },
  "cart.checkout": { ar: "إتمام الطلب", en: "Checkout" },
  "cart.clear": { ar: "إفراغ السلة", en: "Clear cart" },
  "cart.continue": { ar: "متابعة التسوق", en: "Continue shopping" },
  "cart.items": { ar: "عنصر", en: "items" },

  // checkout form
  "checkout.title": { ar: "بيانات الطلب", en: "Order Details" },
  "checkout.name": { ar: "الاسم", en: "Name" },
  "checkout.phone": { ar: "رقم الجوال", en: "Phone" },
  "checkout.address": { ar: "العنوان", en: "Address" },
  "checkout.notes": { ar: "ملاحظات", en: "Notes" },
  "checkout.type.delivery": { ar: "توصيل", en: "Delivery" },
  "checkout.type.pickup": { ar: "استلام", en: "Pickup" },
  "checkout.submit": { ar: "تأكيد الطلب عبر واتساب", en: "Confirm via WhatsApp" },
  "checkout.minorder": { ar: "الحد الأدنى للطلب", en: "Minimum order" },

  // track
  "track.title": { ar: "تتبع طلبك", en: "Track Your Order" },
  "track.placeholder": { ar: "أدخل رمز الطلب", en: "Enter order code" },
  "track.button": { ar: "تتبع", en: "Track" },
  "track.notfound": { ar: "لم يتم العثور على الطلب", en: "Order not found" },

  // contact
  "contact.title": { ar: "تواصل معنا", en: "Contact Us" },
  "contact.address": { ar: "العنوان", en: "Address" },
  "contact.phone": { ar: "الهاتف", en: "Phone" },
  "contact.email": { ar: "البريد الإلكتروني", en: "Email" },
  "contact.hours": { ar: "ساعات العمل", en: "Opening Hours" },

  // qr
  "qr.title": { ar: "رمز QR للقائمة", en: "Menu QR Code" },
  "qr.subtitle": {
    ar: "امسح الرمز لعرض القائمة على هاتفك",
    en: "Scan to view the menu on your phone",
  },
  "qr.download": { ar: "تحميل الرمز", en: "Download QR" },

  // footer
  "footer.quicklinks": { ar: "روابط سريعة", en: "Quick Links" },
  "footer.contact": { ar: "تواصل", en: "Contact" },
  "footer.rights": { ar: "جميع الحقوق محفوظة", en: "All rights reserved" },

  // admin
  "admin.login.title": { ar: "تسجيل دخول الإدارة", en: "Admin Login" },
  "admin.username": { ar: "اسم المستخدم", en: "Username" },
  "admin.password": { ar: "كلمة المرور", en: "Password" },
  "admin.login.button": { ar: "دخول", en: "Sign in" },
  "admin.login.error": {
    ar: "بيانات الدخول غير صحيحة",
    en: "Invalid credentials",
  },
  "admin.dashboard.title": { ar: "لوحة التحكم", en: "Dashboard" },
  "admin.logout": { ar: "تسجيل خروج", en: "Logout" },
  "admin.tab.products": { ar: "المنتجات", en: "Products" },
  "admin.tab.offers": { ar: "العروض", en: "Offers" },
  "admin.tab.reviews": { ar: "التقييمات", en: "Reviews" },
  "admin.tab.orders": { ar: "الطلبات", en: "Orders" },
  "admin.tab.settings": { ar: "الإعدادات", en: "Settings" },

  // common
  "common.currency": { ar: "ر.س", en: "SAR" },
  "common.loading": { ar: "جاري التحميل...", en: "Loading..." },
  "common.save": { ar: "حفظ", en: "Save" },
  "common.delete": { ar: "حذف", en: "Delete" },
  "common.edit": { ar: "تعديل", en: "Edit" },
  "common.add": { ar: "إضافة", en: "Add" },
  "common.cancel": { ar: "إلغاء", en: "Cancel" },
  "common.approve": { ar: "اعتماد", en: "Approve" },
  "common.viewall": { ar: "عرض الكل", en: "View all" },
} satisfies Dict;

export type DictKey = keyof typeof dict;

export function t(key: DictKey, locale: Locale): string {
  return dict[key]?.[locale] ?? (key as string);
}
