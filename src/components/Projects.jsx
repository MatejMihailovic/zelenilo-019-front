import { useMemo, useState } from "react";
import { useLanguage } from "../i18n/context.js";
import photos, { CATEGORIES, photoById } from "../data/photos.js";
import Photo from "./Photo.jsx";
import SectionHeading from "./SectionHeading.jsx";
import Slideshow from "./Slideshow.jsx";

const FILTERS = ["all", ...CATEGORIES];

function BeforeAfter() {
  const { t } = useLanguage();
  const labels = t.projects.beforeAfter;
  const pairs = [
    { photo: photoById["vineyard-before"], label: labels.before, tone: "bg-cream text-forest-900" },
    { photo: photoById["vineyard-after"], label: labels.after, tone: "bg-lime text-forest-900" },
  ];

  return (
    <div className="mt-16 grid items-center gap-10 border-t border-cream/10 pt-12 lg:mt-24 lg:grid-cols-12 lg:pt-20">
      <div className="lg:col-span-4">
        <SectionHeading tone="dark" size="md" eyebrow={labels.eyebrow} title={labels.title} text={labels.text} />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-8">
        {pairs.map(({ photo, label, tone }) => (
          <figure key={photo.id} className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-forest-950">
            <Photo photo={photo} sizes="(min-width: 1024px) 400px, 50vw" className="h-full w-full object-cover" />
            <figcaption
              className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider sm:left-4 sm:top-4 sm:px-4 sm:py-1.5 sm:text-sm ${tone}`}
            >
              {label}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(
    () => (filter === "all" ? photos : photos.filter((photo) => photo.category === filter)),
    [filter]
  );

  const countFor = (key) => (key === "all" ? photos.length : photos.filter((p) => p.category === key).length);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="section-anchor overflow-hidden bg-forest-900 py-20 lg:py-28"
    >
      <div className="container-page">
        <div className="flex flex-col gap-8">
          <SectionHeading
            id="projects-title"
            tone="dark"
            eyebrow={t.projects.eyebrow}
            title={t.projects.title}
            text={t.projects.text}
          />
          <div role="group" aria-label={t.projects.eyebrow} className="flex flex-wrap gap-2">
            {FILTERS.map((key) => {
              const active = key === filter;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(key)}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? "bg-lime text-forest-900"
                      : "text-cream/80 ring-1 ring-inset ring-cream/20 hover:bg-cream/10 hover:text-cream"
                  }`}
                >
                  {t.projects.filters[key]}
                  <span className={`text-xs tabular-nums ${active ? "text-forest-900/60" : "text-cream/45"}`}>
                    {countFor(key)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 lg:mt-14">
          {/* Re-mount on filter change so the slideshow starts from the first photo of the new set. */}
          <Slideshow key={filter} photos={filtered} />
        </div>

        <BeforeAfter />
      </div>
    </section>
  );
}
