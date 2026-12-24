import { useRef } from "react";

const SWIPE_DISTANCE = 40;
const TAP_TOLERANCE = 8;

// Pointer handlers that detect horizontal swipes and taps (touch, pen and mouse).
// Interactions that start on a button or link are ignored so controls keep working.
export default function useSwipe({ onSwipeLeft, onSwipeRight, onTap }) {
  const start = useRef(null);

  return {
    onPointerDown(event) {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (event.target.closest("button, a")) return;
      start.current = { x: event.clientX, y: event.clientY };
    },
    onPointerUp(event) {
      const origin = start.current;
      start.current = null;
      if (!origin) return;

      const dx = event.clientX - origin.x;
      const dy = event.clientY - origin.y;

      if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy) * 1.2) {
        (dx < 0 ? onSwipeLeft : onSwipeRight)?.();
      } else if (Math.abs(dx) < TAP_TOLERANCE && Math.abs(dy) < TAP_TOLERANCE) {
        onTap?.();
      }
    },
    onPointerCancel() {
      start.current = null;
    },
  };
}
