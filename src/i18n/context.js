import { createContext, useContext } from "react";

export const LanguageContext = createContext(null);

// Returns { lang, t } where `t` is the translation object for the active language.
export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return value;
}
