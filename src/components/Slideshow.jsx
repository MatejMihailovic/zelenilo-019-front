import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/context.js";
import useSwipe from "../hooks/useSwipe.js";
import Icon from "./Icon.jsx";
import Lightbox from "./Lightbox.jsx";
import Photo from "./Photo.jsx";

const AUTOPLAY_MS = 6000;

const pad = (n) => String(n).padStart(2, "0");

function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

// Pause autoplay for keyboard focus only – mouse clicks on the controls also move focus.
function isFocusVisible(element) {
  try {
    return element.matches(":focus-visible");
  } catch {
    return true;
  }
}

// Is slide `i` the current slide or one of its direct neighbours (wrapping around)?
function isNear(i, index, count) {
  const offset = (i - index + count) % count;
  return offset === 0 || offset === 1 || offset === count - 1;
}

export default function Slideshow({ photos }) {
  const { lang, t } = useLanguage();
  const labels = t.projects;
  const count = photos.length;

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [hovered, setHovered] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  // Slides whose images have been mounted stay mounted, so going back never re-downloads or flashes.
  const [mounted, setMounted] = useState(() => new Set());

  const rootRef = useRef(null);
  const thumbsRef = useRef(null);

  const go = useCallback((delta) => setIndex((i) => (i + delta + count) % count), [count]);
  const closeLightbox = useCallback(() => setLightboxOpen(false), []);

  // Autoplay advances when the progress bar animation ends, so pausing (hover, focus,
  // off-screen, hidden tab, open lightbox) freezes the bar and the timer together.
  const running = playing && !hovered && !keyboardFocus && inView && pageVisible && !lightboxOpen && count > 1;

  useEffect(() => {
    setMounted((previous) => {
      const next = new Set(previous);
      photos.forEach((_, i) => isNear(i, index, count) && next.add(i));
      return next.size === previous.size ? previous : next;
    });
  }, [index, count, photos]);

  useEffect(() => {
    const element = rootRef.current;
    if (!element || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  // Keep the active thumbnail visible in the horizontally scrolling strip (mobile).
  useEffect(() => {
    const strip = thumbsRef.current;
    const thumb = strip?.children[index];
    if (!strip || !thumb || strip.scrollWidth <= strip.clientWidth) return;
    strip.scrollTo({ left: thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2, behavior: "smooth" });
  }, [index]);

  const swipe = useSwipe({
    onSwipeLeft: () => go(1),
    onSwipeRight: () => go(-1),
    onTap: () => setLightboxOpen(true),
  });

  const onKeyDown = (event) => {
    if (lightboxOpen) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    }
  };

  const current = photos[index];

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.carousel}
      onKeyDown={onKeyDown}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setHovered(false)}
      onFocus={(event) => setKeyboardFocus(isFocusVisible(event.target))}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setKeyboardFocus(false)}
      className="grid gap-6 lg:grid-cols-12 lg:gap-10"
    >
      {/* Stage */}
      <div
        className="group relative aspect-[4/5] cursor-zoom-in touch-pan-y select-none overflow-hidden rounded-3xl bg-forest-950 sm:aspect-[4/3] lg:col-span-8"
        {...swipe}
      >
        {photos.map((photo, i) => {
          const active = i === index;
          const render = isNear(i, index, count) || mounted.has(i);
          return (
            <figure
              key={photo.id}
              aria-hidden={!active}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${active ? "opacity-100" : "opacity-0"}`}
            >
              {render && (
                <>
                  <img
                    src={photo.thumb}
                    alt=""
                    draggable={false}
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
                  />
                  <Photo
                    photo={photo}
                    sizes="(min-width: 1280px) 820px, (min-width: 1024px) 66vw, 100vw"
                    loading="eager"
                    className="relative h-full w-full object-contain"
                  />
                </>
              )}
            </figure>
          );
        })}

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={labels.open}
          className="icon-btn absolute right-3 top-3 bg-forest-950/50 text-cream backdrop-blur hover:bg-lime hover:text-forest-900 sm:right-4 sm:top-4"
        >
          <Icon name="expand" className="h-5 w-5" />
        </button>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={labels.prev}
              className="icon-btn absolute left-3 top-1/2 h-12 w-12 -translate-y-1/2 bg-forest-950/50 text-cream backdrop-blur hover:bg-lime hover:text-forest-900 sm:left-4 lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
            >
              <Icon name="chevronLeft" className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={labels.next}
              className="icon-btn absolute right-3 top-1/2 h-12 w-12 -translate-y-1/2 bg-forest-950/50 text-cream backdrop-blur hover:bg-lime hover:text-forest-900 sm:right-4 lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
            >
              <Icon name="chevronRight" className="h-6 w-6" />
            </button>
          </>
        )}
      </div>

      {/* Side panel: counter, caption, controls, thumbnails */}
      <div className="flex min-w-0 flex-col lg:col-span-4">
        <div className="flex items-center justify-between gap-4">
          <p className="font-display text-4xl tabular-nums text-cream lg:text-5xl">
            {pad(index + 1)}
            <span className="text-xl text-cream/40 lg:text-2xl">
              {" "}
              / {pad(count)}
            </span>
          </p>
          <span className="rounded-full bg-lime/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-lime">
            {labels.filters[current.category]}
          </span>
        </div>

        <p className="mt-4 min-h-[3.5rem] text-lg leading-snug text-cream/85" aria-live={running ? "off" : "polite"}>
          {current.caption[lang]}
        </p>

        <div className="mt-5 h-0.5 overflow-hidden rounded-full bg-cream/15">
          {count > 1 && (
            <div
              key={`${index}-${playing}`}
              className="h-full origin-left bg-lime"
              style={{
                animation: `slideshow-progress ${AUTOPLAY_MS}ms linear forwards`,
                animationPlayState: running ? "running" : "paused",
                visibility: playing ? "visible" : "hidden",
              }}
              onAnimationEnd={() => go(1)}
            />
          )}
        </div>

        <div className="mt-5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={labels.prev}
            className="icon-btn text-cream ring-1 ring-inset ring-cream/20 hover:bg-cream hover:text-forest-900"
          >
            <Icon name="chevronLeft" className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? labels.pause : labels.play}
            aria-pressed={playing}
            className="icon-btn bg-lime text-forest-900 hover:bg-lime-light"
          >
            <Icon name={playing ? "pause" : "play"} className="h-4 w-4 fill-current" strokeWidth={1} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={labels.next}
            className="icon-btn text-cream ring-1 ring-inset ring-cream/20 hover:bg-cream hover:text-forest-900"
          >
            <Icon name="chevronRight" className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={labels.open}
            className="icon-btn ml-auto text-cream ring-1 ring-inset ring-cream/20 hover:bg-cream hover:text-forest-900"
          >
            <Icon name="expand" className="h-5 w-5" />
          </button>
        </div>

        <div
          ref={thumbsRef}
          role="group"
          aria-label={labels.thumbnails}
          className="relative -mx-4 mt-6 flex snap-x gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0"
        >
          {photos.map((photo, i) => {
            const active = i === index;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${pad(i + 1)} – ${photo.caption[lang]}`}
                aria-current={active ? "true" : undefined}
                className={`relative aspect-square w-20 shrink-0 snap-start overflow-hidden rounded-xl transition duration-300 sm:w-24 lg:w-auto ${
                  active ? "ring-2 ring-lime ring-offset-2 ring-offset-forest-900" : "opacity-55 hover:opacity-100"
                }`}
              >
                <img
                  src={photo.thumb}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>

      {lightboxOpen && (
        <Lightbox photos={photos} index={index} onIndexChange={setIndex} onClose={closeLightbox} />
      )}
    </div>
  );
}
