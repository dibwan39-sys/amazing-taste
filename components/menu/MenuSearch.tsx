"use client";

import { useLanguage } from "@/components/common/LanguageProvider";

export function MenuSearch({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const { t } = useLanguage();
  return (
    <div className="relative">
      <span className="pointer-events-none absolute inset-y-0 start-3 grid place-items-center text-ink-soft">
        🔍
      </span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t("menu.search")}
        className="input ps-10"
      />
    </div>
  );
}
