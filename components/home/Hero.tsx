"use client";

import Image from "next/image";
import { useLanguage } from "@/components/common/LanguageProvider";
import { Button } from "@/components/common/Button";
import { brand } from "@/config/brand";
import { restaurant } from "@/data/restaurant";

export function Hero() {
  const { t, isAr } = useLanguage();

  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80)",
        }}
      />
      <div className="gradient-hero absolute inset-0" />

      {/* soft gold glow behind the logo */}
      <div className="pointer-events-none absolute start-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-brand-500/25 blur-3xl" />

      <div className="container-page relative flex min-h-[92vh] flex-col items-center justify-center py-20 text-center text-white">
        {/* Featured logo medallion */}
        <div className="animate-fade-up">
          <div className="group relative mx-auto animate-float">
            {/* rotating gold halo */}
            <div className="absolute -inset-4 rounded-[2.2rem] bg-gradient-to-tr from-brand-500/40 via-transparent to-brand-300/40 blur-md" />
            <div className="relative rounded-[2rem] border border-brand-400/50 bg-noir/40 p-3 shadow-gold backdrop-blur-md">
              <div className="relative h-40 w-60 sm:h-52 sm:w-80">
                <Image
                  src="/logo/logo.png"
                  alt={isAr ? brand.name.ar : brand.name.en}
                  fill
                  priority
                  sizes="(max-width: 640px) 240px, 320px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        <span className="mt-8 inline-flex animate-fade-up items-center gap-2 rounded-full border border-brand-500/40 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-brand-300 backdrop-blur">
          ✦ {isAr ? brand.tagline.ar : brand.tagline.en}
        </span>

        <h1 className="heading-xl mt-4 max-w-3xl animate-fade-up text-balance drop-shadow-lg">
          <span className="text-gold-foil">{isAr ? brand.name.ar : brand.name.en}</span>
        </h1>

        <p className="lead mt-4 max-w-xl animate-fade-up text-white/85">
          {isAr ? restaurant.about.ar : restaurant.about.en}
        </p>

        <div className="mt-9 flex animate-fade-up flex-wrap justify-center gap-3">
          <Button href="/menu" size="lg">
            {t("hero.cta.menu")}
          </Button>
          <Button
            href="/offers"
            size="lg"
            variant="outline"
            className="border-brand-500/60 bg-white/5 text-brand-300 hover:bg-brand-500/15"
          >
            {t("hero.cta.order")}
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-14 grid w-full max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-brand-500/20 bg-brand-500/10 sm:grid-cols-4">
          {restaurant.stats.map((s) => (
            <div key={s.value} className="animate-fade-up bg-noir/60 p-5 backdrop-blur">
              <div className="font-display text-3xl font-extrabold text-brand-300">
                {s.value}
              </div>
              <div className="mt-1 text-xs uppercase tracking-wider text-white/70">
                {isAr ? s.labelAr : s.labelEn}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
