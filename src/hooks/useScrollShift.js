import { useEffect, useRef } from "react";

// Returns a ref for an element whose children should move while the page scrolls.
// The element gets a `--scroll` CSS variable going from 0 (page top, or the element just entering
// the screen) to 1 (scrolled past). Writing a variable instead of React state avoids re-rendering
// on every scroll event. Visitors who prefer reduced motion keep `--scroll` unset (= no movement).
export default function useScrollShift() {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const top = element.getBoundingClientRect().top + window.scrollY;
      const start = Math.max(0, top - window.innerHeight);
      const end = top + element.offsetHeight;
      const progress = Math.min(1, Math.max(0, (window.scrollY - start) / (end - start)));
      element.style.setProperty("--scroll", progress.toFixed(4));
    };
    // At most one update per painted frame, however many scroll events arrive.
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return ref;
}
