"use client";

import { createContext, useContext, useMemo, useCallback, useEffect, useState } from "react";
import { getDictionary } from "../lib/i18n";
import { useRouter } from "next/navigation";

const I18nContext = createContext(null);

export function I18nProvider({ initialLang = "en", children }) {
  const [language, setLanguage] = useState(initialLang);
  const router = useRouter();

  const dictionary = useMemo(() => getDictionary(language), [language]);
  const direction = language === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("lang", language);
    html.setAttribute("dir", direction);
  }, [language, direction]);

  const setLang = useCallback((lang) => {
    const next = lang === "ar" ? "ar" : "en";
    setLanguage(next);
    document.cookie = `jkfc_lang=${next}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  }, [router]);

  const toggleLang = useCallback(() => {
    setLang(language === "ar" ? "en" : "ar");
  }, [language, setLang]);

  const value = useMemo(() => ({
    lang: language,
    dir: direction,
    t: dictionary,
    setLang,
    toggleLang,
  }), [language, direction, dictionary, setLang, toggleLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}



