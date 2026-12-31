/** One answer for every script to "may this move?". The stylesheets ask the same question with a media query and the classes below. */
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const root = document.documentElement;

/** The visitor's device asks for less motion. */
export const calmed = () => calm.matches;
/** The device can't keep up. ease.ts decides that. */
export const light = () => root.matches(".light");
/** The visitor pressed pause. */
export const still = () => root.matches(".still");
/** Extras such as dust and the camera need all three to be fine. */
export const paused = () => calmed() || light() || still();

/** Runs when any of the three changes, also when someone switches the setting while the page is open. */
export function onMotionChange(react: () => void) {
  document.addEventListener("motionchange", react);
  calm.addEventListener("change", react);
}
export const tellMotionChange = () => document.dispatchEvent(new Event("motionchange"));
