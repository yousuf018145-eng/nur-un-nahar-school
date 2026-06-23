import { createContext, useContext, useEffect, useState } from "react";

export type Language = "bn" | "en";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (bn: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "bn",
  setLang: () => {},
  t: (bn) => bn,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem("school_lang");
      return saved === "en" ? "en" : "bn";
    } catch {
      return "bn";
    }
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem("school_lang", newLang);
    } catch {
      // ignore
    }
  };

  const t = (bn: string, en: string) => (lang === "en" ? en : bn);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "bn";
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
