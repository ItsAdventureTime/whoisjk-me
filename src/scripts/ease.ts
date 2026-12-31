import { tellMotionChange } from "./motion";

/** Watches how the page runs, and drops the extras on a device that can't keep up. The pictures and the words stay the same. */
interface Device extends Navigator {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
}
/** A frame this long is a stutter you can see. A phone in low power mode draws one every 33 ms, and that is fine. */
const slow = 50;
/** How many frames to look at before judging, and how many of them may be slow. */
const sample = 90;
const allowed = 14;

export function setUpEase() {
  const root = document.documentElement;
  const lighten = () => {
    root.classList.add("light");
    tellMotionChange();
  };
  const { deviceMemory = 8, hardwareConcurrency = 8, connection } = navigator as Device;
  if (deviceMemory <= 3 || hardwareConcurrency <= 2 || connection?.saveData) return lighten();

  // Only scrolling counts, because that is when a slow device shows.
  let [frame, before, until, seen, late] = [0, 0, 0, 0, 0];
  const count = (now: number) => {
    if (before) {
      seen += 1;
      if (now - before > slow) late += 1;
    }
    before = now;
    if (late > allowed) {
      removeEventListener("scroll", watch);
      return lighten();
    }
    // Start over now and then, so a few slow moments an hour apart never add up.
    if (seen >= sample) seen = late = 0;
    frame = now < until ? requestAnimationFrame(count) : 0;
  };
  const watch = () => {
    until = performance.now() + 150;
    if (frame) return;
    before = 0;
    frame = requestAnimationFrame(count);
  };
  addEventListener("scroll", watch, { passive: true });
}
