import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

import en from "./en.json";
import ja from "./ja.json";
import es from "./es.json";

/* ---------- TYPES ---------- */
export type Language = "en" | "ja" | "es";

type Translations = typeof en;

const translationMap: Record<Language, Translations> = { en, ja, es };

/* ---------- CONTEXT ---------- */
interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

/* ---------- HELPER : deep key lookup ---------- */
// supports dot-notation like "navbar.title"
function getNestedValue(obj: Record<string, unknown>, path: string): string {
  const value = path.split(".").reduce<unknown>((acc, part) => {
    if (acc && typeof acc === "object") return (acc as Record<string, unknown>)[part];
    return undefined;
  }, obj);

  return typeof value === "string" ? value : path;
}

/* ---------- PROVIDER ---------- */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem("app-language") as Language | null;
    return stored && translationMap[stored] ? stored : "en";
  });

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("app-language", lang);
  }, []);

  const t = useCallback(
    (key: string): string => getNestedValue(translationMap[language] as unknown as Record<string, unknown>, key),
    [language],
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

/* ---------- HOOK ---------- */
export function useTranslation() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useTranslation must be used within LanguageProvider");
  return ctx;
}
