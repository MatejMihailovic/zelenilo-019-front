import { useLanguage } from "../i18n/context.js";
import company from "../data/company.js";
import Icon from "./Icon.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function Contact() {
  const { lang, t } = useLanguage();
  const c = t.contact;
  const mailto = `mailto:${company.email}?subject=${encodeURIComponent(c.mailSubject)}`;

  const details = [
    { icon: "phone", label: c.phone, value: company.phoneDisplay, href: `tel:${company.phone}` },
    { icon: "mail", label: c.email, value: company.email, href: mailto },
    { icon: "pin", label: c.address, value: c.addressValue, href: company.mapsUrl, external: true },
    { icon: "clock", label: c.hours, value: c.hoursValue },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-anchor py-20 lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id="contact-title" eyebrow={c.eyebrow} title={c.title} text={c.text} />

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:${company.phone}`} className="btn-primary">
              <Icon name="phone" className="h-4 w-4" />
              {c.callNow}
            </a>
            <a href={mailto} className="btn-outline">
              <Icon name="mail" className="h-4 w-4" />
              {c.writeUs}
            </a>
          </div>

          <dl className="mt-10 divide-y divide-forest-900/10 border-y border-forest-900/10">
            {details.map(({ icon, label, value, href, external }) => (
              <div key={label} className="flex items-start gap-4 py-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-lime/35 text-forest-700">
                  <Icon name={icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <dt className="text-xs font-bold uppercase tracking-wider text-muted">{label}</dt>
                  <dd className="mt-1 break-words text-lg font-semibold text-forest-900">
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="underline decoration-lime decoration-2 underline-offset-4 transition hover:decoration-forest-900"
                      >
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-8 rounded-2xl bg-sand/70 p-5 text-sm text-muted">
            <p className="flex items-center gap-2 font-bold uppercase tracking-wider text-forest-900">
              <Icon name="building" className="h-4 w-4" />
              {c.company}
            </p>
            <p className="mt-2 font-semibold text-forest-900">{company.legalName}</p>
            <p className="mt-1">
              {c.taxId}: <span className="tabular-nums">{company.taxId}</span>
              <span className="mx-2 text-forest-900/30">·</span>
              {c.registrationNumber}: <span className="tabular-nums">{company.registrationNumber}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col lg:col-span-7">
          <div className="min-h-[22rem] flex-1 overflow-hidden rounded-3xl bg-sand ring-1 ring-forest-900/5 lg:min-h-[32rem]">
            <iframe
              title={c.mapTitle}
              src={company.mapEmbedUrl.replaceAll("{lang}", lang)}
              className="h-full min-h-[22rem] w-full lg:min-h-[32rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <a
            href={company.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 self-start text-sm font-semibold text-forest-700 hover:text-forest-900"
          >
            {c.directions}
            <Icon name="external" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
