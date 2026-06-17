import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page grid min-h-[70vh] place-items-center py-20 text-center">
      <div>
        <p className="font-display text-7xl font-extrabold text-brand-400">404</p>
        <h1 className="heading-md mt-4 text-ink">الصفحة غير موجودة · Page not found</h1>
        <p className="lead mt-2 text-ink-soft">
          عذراً، لم نتمكن من العثور على هذه الصفحة.
          <br />
          Sorry, we couldn&apos;t find that page.
        </p>
        <Link href="/" className="btn-primary mt-6 inline-flex">
          العودة للرئيسية · Back home
        </Link>
      </div>
    </div>
  );
}
