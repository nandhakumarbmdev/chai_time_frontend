import { useRef } from 'react';

const MAX_DELAY_MS = 350;
const MAX_DISTANCE_PX = 30;
// A single tap already does something on these, so they never count towards a triple tap
const IGNORE = 'button, a, input, textarea, select, label, [role="dialog"]';

/** onClick handler that fires on three quick taps (or clicks) on a non-interactive spot */
export function useTripleTap(onTripleTap) {
  const last = useRef(null);

  return (e) => {
    if (e.target.closest(IGNORE)) {
      last.current = null;
      return;
    }
    const prev = last.current;
    const follows =
      prev && e.timeStamp - prev.time < MAX_DELAY_MS && Math.hypot(e.clientX - prev.x, e.clientY - prev.y) < MAX_DISTANCE_PX;
    const count = follows ? prev.count + 1 : 1;
    if (count === 3) {
      last.current = null;
      onTripleTap();
    } else {
      last.current = { count, time: e.timeStamp, x: e.clientX, y: e.clientY };
    }
  };
}
