"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  defaultLocale,
  dir as dirOf,
  type DictKey,
  type Locale,
  t as translate,
} from "@/lib/i18n";

type LanguageContextValue = {
  locale: Locale;
  isAr: boolean;
  dir: "rtl" | "ltr";
  setLocale: (l: Locale) => void;
  toggle: () => void;
  t: (key: DictKey) => string;
  /** Pick the localized field from a bilingual record (e.g. `f(product, "name")`). */
  f: (obj: Record<string, any>, base: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "at_locale";

export function LanguageProvider({
  initialLocale = defaultLocale,
  children,
}: {
  initialLocale?: Locale;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  // Hydrate from saved preference on the client.
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (saved === "ar" || saved === "en") setLocaleState(saved);
  }, []);

  // Reflect locale onto <html> and persist it.
  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = dirOf(locale);
    window.localStorage.setItem(STORAGE_KEY, locale);
    document.cookie = `${STORAGE_KEY}=${locale}; path=/; max-age=31536000`;
  }, [locale]);

  const setLocale = useCallback((l: Locale) => setLocaleState(l), []);
  const toggle = useCallback(
    () => setLocaleState((l) => (l === "ar" ? "en" : "ar")),
    []
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      isAr: locale === "ar",
      dir: dirOf(locale),
      setLocale,
      toggle,
      t: (key: DictKey) => translate(key, locale),
      f: (obj, base) =>
        (obj?.[base + (locale === "ar" ? "Ar" : "En")] ?? "") as string,
    }),
    [locale, setLocale, toggle]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx)
    throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
