"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useLanguage } from "@/components/common/LanguageProvider";
import { SectionTitle } from "@/components/common/SectionTitle";
import { cn } from "@/lib/utils";
import type { GalleryImage } from "@/data/gallery";

export function Gallery({
  images,
  limit,
  showHeader = true,
}: {
  images: GalleryImage[];
  limit?: number;
  showHeader?: boolean;
}) {
  const { t } = useLanguage();
  const items = limit ? images.slice(0, limit) : images;
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const move = useCallback(
    (dir: number) =>
      setActive((i) =>
        i === null ? i : (i + dir + items.length) % items.length
      ),
    [items.length]
  );

  // Keyboard controls for the lightbox.
  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, close, move]);

  if (items.length === 0) return null;

  return (
    <section className="container-page py-16">
      {showHeader && (
        <SectionTitle
          title={t("section.gallery.title")}
          subtitle={t("section.gallery.subtitle")}
        />
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((img, i) => (
          <button
            key={img.src}
            onClick={() => setActive(i)}
            aria-label={img.alt}
            className={cn(
              "group relative aspect-square overflow-hidden rounded-2xl bg-noir/5 ring-1 ring-brand-100 transition duration-300 hover:ring-brand-400 hover:shadow-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
              // hero tile: wide banner on larger screens only (safe on mobile — no row-span)
              i === 0 && "sm:col-span-2 sm:aspect-[2/1]"
            )}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              loading="lazy"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition duration-500 group-hover:scale-110"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-noir/60 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
            <span className="absolute bottom-3 start-3 translate-y-2 text-sm font-bold text-white opacity-0 drop-shadow transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              🔍
            </span>
          </button>
        ))}
      </div>

      {limit && images.length > limit && (
        <div className="mt-8 text-center">
          <Link href="/gallery" className="btn-outline">
            {t("common.viewall")} →
          </Link>
        </div>
      )}

      {/* Lightbox */}
      {active !== null && (
        <div
          className="fixed inset-0 z-[70] grid place-items-center bg-noir/90 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            onClick={close}
            aria-label="Close"
            className="absolute end-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
          >
            ✕
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); move(-1); }}
            aria-label="Previous"
            className="absolute start-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
          >
            ‹
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); move(1); }}
            aria-label="Next"
            className="absolute end-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
          >
            ›
          </button>
          <div
            className="relative h-[80vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={items[active].src}
              alt={items[active].alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>
        </div>
      )}
    </section>
  );
}
