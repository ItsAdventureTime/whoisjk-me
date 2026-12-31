import { calmed, onMotionChange, paused } from "./motion";

/** The camera: it leans with the mouse, turns a print toward it, and lets each title rise when you get there. */
const sets = ".scene, .canola, .ridge, .painting, .easel, .title-card, .landing, .sky, .mentor, .daybreak, .cutting-room, .street, .cosmos, .icefield, .boulevard, .dream, .tide";
/** Things that stand in front of the picture, so they move the other way. */
const props = ".earth-up, .dial, .wires, .source, .slate, .oasis, .town-sign, .drive, .truck, .burger, .seat, .totem";
const prints = ".route li, .strengths li, .parts li, .supplies li, .celluloid a";

/** Wraps every word of a plain title, so the words can come up one after the other. The text itself doesn't change. */
function split(title: HTMLElement) {
  const words = (title.textContent ?? "").trim().split(/\s+/);
  title.replaceChildren(...words.flatMap((text, index) => {
    const word = document.createElement("span");
    const inner = document.createElement("span");
    word.className = "word";
    inner.textContent = text;
    inner.style.transitionDelay = `${Math.min(index * 55, 440)}ms`;
    word.append(inner);
    return index ? [" ", word] : [word];
  }));
  title.classList.add("rise");
}

/** Hides each plain title behind its own line, and lets it up when it comes into view. This has to run before the first paint. */
export function setUpTitles() {
  if (calmed()) return;
  const risen = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.add("up");
      risen.unobserve(target);
    }
  }, { rootMargin: "0px 0px -9% 0px" });
  for (const title of document.querySelectorAll<HTMLElement>("main :is(h2, h3, h4)")) {
    if (title.childElementCount || title.ariaLabel || title.closest("li")) continue;
    split(title);
    risen.observe(title);
  }
}

export function setUpCamera() {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  // Only what is on screen moves, and only until it has caught up with the mouse.
  const live = new Map<Element, [HTMLElement, number][]>();
  let [x, y, toX, toY, frame, before] = [0, 0, 0, 0, 0, 0];
  // While the page scrolls, the pictures already move. The camera waits its turn, so the two never compete for a frame.
  let scrolling = 0;
  const place = () => {
    for (const layers of live.values()) for (const [layer, depth] of layers) layer.style.translate = `${(x * depth).toFixed(2)}px ${(y * depth * 0.6).toFixed(2)}px`;
  };
  const follow = (now: number) => {
    // The share of the way it covers depends on the time that passed, so it is as quick on a 120 Hz screen as on a 60 Hz one.
    const share = 1 - 0.925 ** (Math.min(now - before, 50) / 16.7);
    before = now;
    if (now - scrolling < 120) {
      frame = requestAnimationFrame(follow);
      return;
    }
    x += (toX - x) * share;
    y += (toY - y) * share;
    const there = Math.abs(toX - x) + Math.abs(toY - y) < 0.01;
    place();
    frame = there ? 0 : requestAnimationFrame(follow);
  };
  const go = () => {
    if (frame) return;
    before = performance.now();
    frame = requestAnimationFrame(follow);
  };

  const seen = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) { live.delete(target); continue; }
      const layers: [HTMLElement, number][] = target.matches(props)
        ? [[target as HTMLElement, 16]]
        : [...target.querySelectorAll<HTMLElement>(":scope > .photo > img, :scope > .mirror img")].map((img) => [img, -15]);
      live.set(target, layers);
    }
    place();
  });
  document.querySelectorAll(`:is(${sets}), :is(${props})`).forEach((set) => seen.observe(set));

  for (const print of document.querySelectorAll(prints)) print.classList.add("tilts");
  let held: HTMLElement | null = null;
  let box: DOMRect | undefined;
  const letGo = () => { if (held) held.style.transform = ""; held = null; };
  addEventListener("scroll", () => {
    scrolling = performance.now();
    box = undefined;
  }, { passive: true });

  addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || paused()) return;
    toX = (event.clientX / innerWidth) * 2 - 1;
    toY = (event.clientY / innerHeight) * 2 - 1;
    go();
    const print = (event.target as Element).closest?.(".tilts");
    const photo = print?.querySelector<HTMLElement>(".photo") ?? null;
    if (photo !== held) letGo();
    if (!print || !photo) return;
    // Measuring makes the browser lay out the page, so it happens once for each print and not for each move of the mouse.
    if (held !== photo) box = undefined;
    held = photo;
    box ??= print.getBoundingClientRect();
    const across = (event.clientX - box.left) / box.width - 0.5;
    const down = (event.clientY - box.top) / box.height - 0.5;
    photo.style.transform = `rotateY(${(across * 16).toFixed(1)}deg) rotateX(${(down * -12).toFixed(1)}deg)`;
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { letGo(); toX = toY = 0; if (!paused()) go(); });
  onMotionChange(() => {
    if (!paused()) return;
    letGo();
    toX = toY = 0;
    go();
  });
}
