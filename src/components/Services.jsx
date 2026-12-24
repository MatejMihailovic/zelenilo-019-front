import { useLanguage } from "../i18n/context.js";
import { photoById } from "../data/photos.js";
import Icon from "./Icon.jsx";
import Photo from "./Photo.jsx";
import SectionHeading from "./SectionHeading.jsx";

const SERVICES = [
  { key: "gardens", icon: "leaf", photo: "garden-03", position: "50% 60%" },
  { key: "parks", icon: "trees", photo: "park-04", position: "50% 35%" },
  { key: "vineyards", icon: "grape", photo: "vineyard-after", position: "50% 65%" },
  { key: "forests", icon: "pine", photo: "forest-02", position: "50% 70%" },
];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" aria-labelledby="services-title" className="section-anchor pb-20 pt-16 lg:pb-28 lg:pt-20">
      <div className="container-page">
        <SectionHeading
          id="services-title"
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          text={t.services.text}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map(({ key, icon, photo: photoId, position }) => {
            const service = t.services.items[key];
            const photo = photoById[photoId];
            return (
              <article
                key={key}
                className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-forest-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest-900/10"
              >
                <div className="aspect-[3/2] overflow-hidden bg-sand">
                  <Photo
                    photo={photo}
                    sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    style={{ objectPosition: position }}
                  />
                </div>
                <div className="relative flex flex-1 flex-col p-6 pt-10">
                  <span className="absolute -top-7 left-6 grid h-14 w-14 place-items-center rounded-2xl bg-lime text-forest-900 shadow-lg shadow-forest-900/10">
                    <Icon name={icon} className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-2xl leading-tight text-forest-900">{service.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{service.text}</p>
                  <ul className="mt-5 space-y-2.5 border-t border-forest-900/10 pt-5 text-sm font-medium text-forest-900">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-moss" strokeWidth={2.25} />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
