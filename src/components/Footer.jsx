import { useLanguage } from "../i18n/context.js";
import company from "../data/company.js";
import { NAV_SECTIONS } from "../data/sections.js";
import Icon from "./Icon.jsx";
import LanguageSwitcher from "./LanguageSwitcher.jsx";
import Logo from "./Logo.jsx";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-forest-950 text-cream/75">
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-5">
          <a href="#top" className="inline-block" aria-label={`Zelenilo Original 019 – ${t.nav.home}`}>
            <Logo tone="dark" />
          </a>
          <p className="mt-5 max-w-sm leading-relaxed">{t.footer.tagline}</p>
          <div className="mt-6 inline-block">
            <LanguageSwitcher tone="dark" />
          </div>
        </div>

        <nav aria-label={t.footer.navTitle} className="lg:col-span-3">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-lime">{t.footer.navTitle}</h2>
          <ul className="mt-5 space-y-3">
            {NAV_SECTIONS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="transition hover:text-cream">
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-lime">{t.footer.contactTitle}</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <a href={`tel:${company.phone}`} className="flex items-center gap-3 transition hover:text-cream">
                <Icon name="phone" className="h-4 w-4 text-lime" />
                {company.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="flex items-center gap-3 break-all transition hover:text-cream">
                <Icon name="mail" className="h-4 w-4 shrink-0 text-lime" />
                {company.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Icon name="pin" className="h-4 w-4 shrink-0 text-lime" />
              {t.contact.addressValue}
            </li>
            <li className="flex items-center gap-3">
              <Icon name="clock" className="h-4 w-4 shrink-0 text-lime" />
              {t.contact.hoursValue}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName} {t.footer.rights}
          </p>
          <p className="tabular-nums">
            {t.contact.taxId} {company.taxId} · {t.contact.registrationNumber} {company.registrationNumber}
          </p>
        </div>
      </div>
    </footer>
  );
}
