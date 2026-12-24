import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/context.js";
import { LANGUAGES } from "../i18n/languages.js";

export default function LanguageSwitcher({ tone = "light", onSelect }) {
  const { lang, t } = useLanguage();
  const dark = tone === "dark";

  return (
    <nav aria-label={t.nav.language}>
      <ul
        className={`flex items-center rounded-full p-1 text-xs font-bold ring-1 ring-inset ${
          dark ? "ring-cream/20" : "bg-white/60 ring-forest-900/10"
        }`}
      >
        {LANGUAGES.map(({ code, short, name }) => {
          const active = code === lang;
          return (
            <li key={code}>
              <Link
                to={`/${code}`}
                hrefLang={code}
                lang={code}
                title={name}
                aria-label={name}
                aria-current={active ? "true" : undefined}
                onClick={onSelect}
                className={`block rounded-full px-2 py-1.5 min-[360px]:px-2.5 tracking-wider transition ${
                  active
                    ? dark
                      ? "bg-lime text-forest-900"
                      : "bg-forest-900 text-cream"
                    : dark
                      ? "text-cream/70 hover:text-cream"
                      : "text-forest-900/70 hover:text-forest-900"
                }`}
              >
                {short}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
