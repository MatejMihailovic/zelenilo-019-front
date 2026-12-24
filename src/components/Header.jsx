import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/context.js";
import company from "../data/company.js";
import { NAV_SECTIONS } from "../data/sections.js";
import Icon from "./Icon.jsx";
import LanguageSwitcher from "./LanguageSwitcher.jsx";
import Logo from "./Logo.jsx";

export default function Header() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => event.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const solid = scrolled || menuOpen;

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
        solid ? "bg-cream/90 shadow-[0_1px_0_rgba(22,36,15,0.08)] backdrop-blur-md" : "bg-cream"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-forest-900 focus:px-4 focus:py-2 focus:text-cream"
      >
        {t.nav.skip}
      </a>

      <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
        <a href="#top" aria-label={`Zelenilo Original 019 – ${t.nav.home}`} onClick={closeMenu}>
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-9 text-[0.95rem] font-semibold text-forest-900/80">
            {NAV_SECTIONS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="transition hover:text-forest-900">
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          <a href={`tel:${company.phone}`} className="btn-primary hidden !py-2.5 lg:inline-flex">
            <Icon name="phone" className="h-4 w-4" />
            {t.nav.call}
          </a>
          <button
            type="button"
            className="icon-btn text-forest-900 hover:bg-forest-900/5 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "close" : "menu"} className="h-6 w-6" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-forest-900/10 lg:hidden">
          <ul className="container-page flex flex-col py-3">
            {NAV_SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={closeMenu}
                  className="flex items-center justify-between border-b border-forest-900/5 py-4 font-display text-2xl text-forest-900"
                >
                  {t.nav[id]}
                  <Icon name="arrowRight" className="h-5 w-5 text-forest-600" />
                </a>
              </li>
            ))}
            <li className="pb-3 pt-5">
              <a href={`tel:${company.phone}`} className="btn-primary w-full">
                <Icon name="phone" className="h-4 w-4" />
                {company.phoneDisplay}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
