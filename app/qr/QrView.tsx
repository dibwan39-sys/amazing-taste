"use client";

import Image from "next/image";
import { useLanguage } from "@/components/common/LanguageProvider";

export function QrView({ dataUrl, url }: { dataUrl: string; url: string }) {
  const { t } = useLanguage();
  return (
    <div className="container-page flex flex-col items-center py-12">
      <div className="card flex flex-col items-center gap-5 p-8">
        <Image
          src={dataUrl}
          alt="Amazing Taste menu QR code"
          width={320}
          height={320}
          unoptimized
          className="rounded-2xl"
        />
        <p className="text-center text-ink-soft">{t("qr.subtitle")}</p>
        <code className="rounded-lg bg-brand-50 px-3 py-1 text-sm text-brand-700" dir="ltr">
          {url}
        </code>
        <a href={dataUrl} download="amazing-taste-menu-qr.png" className="btn-primary">
          ⬇️ {t("qr.download")}
        </a>
      </div>
    </div>
  );
}
