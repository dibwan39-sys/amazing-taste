"use client";

import { useLanguage } from "./LanguageProvider";
import type { DictKey } from "@/lib/i18n";

export function PageTitle({
  titleKey,
  subtitleKey,
}: {
  titleKey: DictKey;
  subtitleKey?: DictKey;
}) {
  const { t } = useLanguage();
  return (
    <div className="gradient-warm">
      <div className="container-page py-12 text-center">
        <h1 className="heading-lg text-ink">{t(titleKey)}</h1>
        {subtitleKey && <p className="lead mt-2 text-ink-soft">{t(subtitleKey)}</p>}
      </div>
    </div>
  );
}
