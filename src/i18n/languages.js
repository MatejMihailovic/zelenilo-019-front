export const LANGUAGES = [
  { code: "sr", short: "SR", name: "Srpski" },
  { code: "en", short: "EN", name: "English" },
  { code: "de", short: "DE", name: "Deutsch" },
];

// Visitors who open the site without a language in the URL get this one.
export const DEFAULT_LANGUAGE = "sr";

export function isSupportedLanguage(code) {
  return LANGUAGES.some((language) => language.code === code);
}
