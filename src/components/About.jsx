import { useLanguage } from "../i18n/context.js";
import { photoById } from "../data/photos.js";
import Icon from "./Icon.jsx";
import Photo from "./Photo.jsx";
import SectionHeading from "./SectionHeading.jsx";

const VALUE_ICONS = ["shield", "sparkles", "map", "layers"];

export default function About() {
  const { t } = useLanguage();
  const photo = photoById["garden-07"];

  return (
    <section id="about" aria-labelledby="about-title" className="section-anchor py-20 lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-5">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-sand lg:aspect-auto lg:h-full lg:min-h-[36rem]">
            <Photo
              photo={photo}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="h-full w-full object-cover"
              style={{ objectPosition: "50% 60%" }}
            />
          </div>
        </div>

        <div className="lg:col-span-7 lg:py-4">
          <SectionHeading id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {t.about.values.map((value, i) => (
              <li key={value.title} className="rounded-3xl bg-white p-6 ring-1 ring-forest-900/5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-lime/35 text-forest-700">
                  <Icon name={VALUE_ICONS[i]} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-xl text-forest-900">{value.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{value.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
