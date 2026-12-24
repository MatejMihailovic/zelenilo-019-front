import { useLanguage } from "../i18n/context.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Process() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="process-title" className="bg-sand py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading id="process-title" align="center" eyebrow={t.process.eyebrow} title={t.process.title} />

        <div className="relative mt-16">
          <span
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-forest-900/15 lg:block"
          />
          <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {t.process.steps.map((step, i) => (
              <li key={step.title} className="text-center">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-cream font-display text-2xl text-forest-900 ring-1 ring-forest-900/10">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-display text-2xl text-forest-900">{step.title}</h3>
                <p className="mx-auto mt-3 max-w-xs leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
