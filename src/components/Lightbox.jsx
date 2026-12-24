import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "../i18n/context.js";
import useSwipe from "../hooks/useSwipe.js";
import Icon from "./Icon.jsx";
import Photo from "./Photo.jsx";

export default function Lightbox({ photos, index, onIndexChange, onClose }) {
  const { lang, t } = useLanguage();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const count = photos.length;
  const photo = photos[index];

  const go = (delta) => onIndexChange((index + delta + count) % count);
  const swipe = useSwipe({ onSwipeLeft: () => go(1), onSwipeRight: () => go(-1) });

  // Lock page scroll and move focus into the dialog; restore both on close.
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowLeft") onIndexChange((index - 1 + count) % count);
      else if (event.key === "ArrowRight") onIndexChange((index + 1) % count);
      else if (event.key === "Tab") {
        // Keep keyboard focus inside the dialog.
        const buttons = dialogRef.current.querySelectorAll("button");
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, count, onIndexChange, onClose]);

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={t.projects.carousel}
      className="fixed inset-0 z-[100] flex animate-fade-in flex-col bg-forest-950/95 text-cream backdrop-blur-sm"
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <p className="text-sm font-semibold tabular-nums text-cream/70">
          {index + 1} {t.projects.of} {count}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.projects.close}
          className="icon-btn bg-cream/10 hover:bg-cream/20"
        >
          <Icon name="close" className="h-6 w-6" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1 touch-pan-y select-none" {...swipe}>
        <Photo
          key={photo.id}
          photo={photo}
          sizes="100vw"
          loading="eager"
          className="absolute inset-0 h-full w-full animate-fade-in object-contain px-2 sm:px-20"
        />
        {/* Hidden neighbours so the next/previous photo is already downloaded. */}
        {count > 1 &&
          [photos[(index + 1) % count], photos[(index - 1 + count) % count]].map((neighbour) => (
            <Photo key={`preload-${neighbour.id}`} photo={neighbour} sizes="100vw" loading="eager" alt="" className="hidden" />
          ))}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t.projects.prev}
              className="icon-btn absolute left-2 top-1/2 h-12 w-12 -translate-y-1/2 bg-forest-950/60 hover:bg-lime hover:text-forest-900 sm:left-5"
            >
              <Icon name="chevronLeft" className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t.projects.next}
              className="icon-btn absolute right-2 top-1/2 h-12 w-12 -translate-y-1/2 bg-forest-950/60 hover:bg-lime hover:text-forest-900 sm:right-5"
            >
              <Icon name="chevronRight" className="h-6 w-6" />
            </button>
          </>
        )}
      </div>

      <p className="px-4 py-4 text-center text-cream/85 sm:py-6">{photo.caption[lang]}</p>
    </div>,
    document.body
  );
}
