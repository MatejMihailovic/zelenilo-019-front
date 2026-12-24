import { useLanguage } from "../i18n/context.js";
import company from "../data/company.js";
import { photoById } from "../data/photos.js";
import useScrollShift from "../hooks/useScrollShift.js";
import Icon from "./Icon.jsx";
import MowingLawn from "./MowingLawn.jsx";
import Photo from "./Photo.jsx";

// `shift` is how far (in rem) a picture travels while the landing section scrolls away: the large one
// goes up and the two small ones go down together, so they never run into each other.
// `zoom` enlarges a photo around `position` when its subject is small.
const MOSAIC = [
  { id: "garden-01", className: "col-span-3 row-span-2", position: "50% 60%", shift: -5, priority: true },
  { id: "garden-05", className: "col-span-2", position: "45% 50%", shift: 4 },
  { id: "park-04", className: "col-span-2", position: "55% 47%", shift: 4, zoom: 2 },
];

export default function Hero() {
  const { t } = useLanguage();
  const mosaicRef = useScrollShift();

  return (
    <section id="top" className="relative overflow-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-24 h-[22rem] w-[22rem] rounded-full bg-lime/25 blur-3xl sm:h-[34rem] sm:w-[34rem] lg:-right-40"
      />

      <div className="container-page relative grid items-center gap-12 pb-20 pt-8 sm:pt-12 lg:grid-cols-12 lg:gap-10 lg:pt-14">
        <div className="lg:col-span-6">
          <p className="eyebrow">
            <Icon name="pin" className="h-4 w-4" />
            {t.hero.eyebrow}
          </p>
          <h1 className="mt-5 font-display text-[2.6rem] leading-[1.05] tracking-tight text-forest-900 sm:text-6xl xl:text-7xl">
            {t.hero.titleStart} <em className="font-normal text-moss">{t.hero.titleAccent}</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t.hero.text}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">
              {t.hero.ctaPrimary}
              <Icon name="arrowRight" className="h-4 w-4" />
            </a>
            <a href="#projects" className="btn-outline">
              {t.hero.ctaSecondary}
            </a>
          </div>

          <ul className="mt-10 space-y-3 border-t border-forest-900/10 pt-8">
            {t.hero.points.map((point) => (
              <li key={point} className="flex items-center gap-3 font-medium text-forest-900">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime/40 text-forest-700">
                  <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-6">
          <div ref={mosaicRef} className="grid h-[24rem] grid-cols-5 grid-rows-2 gap-3 sm:h-[32rem] sm:gap-4 lg:h-[38rem]">
            {MOSAIC.map(({ id, className, position, shift, zoom = 1, priority }) => {
              const photo = photoById[id];
              return (
                <div
                  key={id}
                  className={`overflow-hidden rounded-3xl bg-sand will-change-transform ${className}`}
                  style={{ transform: `translateY(calc(var(--scroll, 0) * ${shift}rem))` }}
                >
                  <Photo
                    photo={photo}
                    sizes={priority || zoom > 1 ? "(min-width: 1024px) 30vw, 60vw" : "(min-width: 1024px) 20vw, 40vw"}
                    priority={priority}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: position, transform: `scale(${zoom})`, transformOrigin: position }}
                  />
                </div>
              );
            })}
          </div>

          <a
            href={`tel:${company.phone}`}
            className="group absolute -bottom-6 left-4 flex items-center gap-4 rounded-2xl bg-white p-4 pr-6 shadow-xl shadow-forest-900/10 ring-1 ring-forest-900/5 transition hover:-translate-y-0.5 sm:left-6 lg:-left-8 lg:bottom-10"
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-lime text-forest-900">
              <Icon name="phone" className="h-5 w-5" />
            </span>
            <span className="flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">{t.hero.callLabel}</span>
              <span className="font-display text-lg font-semibold text-forest-900">{company.phoneDisplay}</span>
              <span className="text-xs text-muted">{t.hero.callHours}</span>
            </span>
          </a>
        </div>
      </div>

      <MowingLawn />
    </section>
  );
}
