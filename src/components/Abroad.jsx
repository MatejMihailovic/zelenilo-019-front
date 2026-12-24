import { useLanguage } from "../i18n/context.js";
import Icon from "./Icon.jsx";

export default function Abroad() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="abroad-title" className="bg-lime">
      <div className="container-page flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between lg:py-16">
        <div className="flex items-start gap-5">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-forest-900 text-lime">
            <Icon name="plane" className="h-6 w-6" />
          </span>
          <div>
            <h2 id="abroad-title" className="font-display text-3xl tracking-tight text-forest-900 lg:text-4xl">
              {t.abroad.title}
            </h2>
            <p className="mt-2 max-w-2xl text-lg text-forest-800">{t.abroad.text}</p>
          </div>
        </div>
        <a href="#contact" className="btn-dark shrink-0 self-start md:self-auto">
          {t.abroad.cta}
          <Icon name="arrowRight" className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
