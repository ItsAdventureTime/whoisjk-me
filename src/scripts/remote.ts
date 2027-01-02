import { calmed, still, tellMotionChange } from "./motion";

/** The set: which channel is on, the remote, the guide, and the tube cut between channels. */
export function setUpRemote() {
  const sections = [...document.querySelectorAll<HTMLElement>("[data-channel]")];
  const number = document.querySelector<HTMLElement>("[data-number]");
  const name = document.querySelector<HTMLElement>("[data-name]");
  const down = document.querySelector<HTMLButtonElement>("[data-down]");
  const up = document.querySelector<HTMLButtonElement>("[data-up]");
  const open = document.querySelector<HTMLButtonElement>("[data-open]");
  const guide = document.querySelector<HTMLDialogElement>("[data-guide]");
  const motion = document.querySelector<HTMLButtonElement>("[data-motion]");
  const far = document.querySelector<HTMLButtonElement>("[data-far]");
  const farWord = document.querySelector<HTMLElement>("[data-far-word]");
  const credits = document.querySelector<HTMLElement>("footer");
  const lastCredit = credits?.querySelector(".roll > :last-child");
  const firstPicture = sections[0]?.querySelector("canvas");
  if (!number || !name || !down || !up || !open || !guide || !motion || !far || !farWord || !credits || !lastCredit || !firstPicture) return;
  const root = document.documentElement;
  let current = 0;
  let shown = 0;
  let watched: HTMLElement | null = null;
  let running: ViewTransition | null = null;
  let last = -Infinity;
  let faces = 0;

  const show = (index: number) => {
    // The readout rolls over like a counter, in the direction you're going.
    if (index !== shown && !calmed() && !still()) number.parentElement?.animate([{ transform: `translateY(${index > shown ? 90 : -90}%)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 300, easing: "cubic-bezier(0.16, 1, 0.3, 1)" });
    shown = index;
    current = index;
    const { dataset, id } = sections[index];
    number.textContent = String(index + 1).padStart(2, "0");
    name.textContent = dataset.channel ?? "";
    down.disabled = index === 0;
    up.disabled = index === sections.length - 1;
    // Fetch what the neighbors open on, so the next press never lands on an empty screen. The rest of a long channel can wait:
    // the browser fetches it when the visitor gets near.
    if (index) for (const near of [sections[index - 1], sections[index + 1]]) for (const img of [...(near?.querySelectorAll("img") ?? [])].slice(0, 4)) img.loading = "eager";
    // The neighbors' title faces too, once the scroll has settled. Otherwise a title could change its lettering while you look at it.
    clearTimeout(faces);
    faces = window.setTimeout(() => {
      for (const near of [sections[index - 1], sections[index + 1]]) {
        const title = near?.querySelector("h2, h3");
        if (!title) continue;
        const { fontWeight, fontFamily } = getComputedStyle(title);
        document.fonts.load(`${fontWeight} 1em ${fontFamily}`).catch(() => {}); // Without the face, the next one in the list does the job.
      }
    }, 200);
    // Loops run only on the channel you're watching.
    if (watched !== sections[index]) {
      watched?.classList.remove("on");
      watched = sections[index];
      watched.classList.add("on");
    }
    guide.querySelector("[aria-current]")?.removeAttribute("aria-current");
    guide.querySelector(`a[href="#${id}"]`)?.setAttribute("aria-current", "true");
  };

  // Skipped channels only have a guessed height, so a far jump draws them all, measures, and lands again.
  // Afterwards the far ones are skipped once more, or a phone would run out of memory.
  let known = 0;
  const land = (index: number, skips: boolean, bottom = false) => {
    const settle = () => (bottom ? credits.scrollIntoView({ behavior: "instant", block: "end" }) : sections[index].scrollIntoView({ behavior: "instant" }));
    if (skips && known !== innerWidth) {
      known = innerWidth;
      root.classList.add("measured");
      const moved = new AbortController();
      for (const type of ["wheel", "touchstart", "keydown"]) addEventListener(type, () => moved.abort(), { signal: moved.signal, passive: true });
      requestAnimationFrame(() => document.fonts.ready.then(() => {
        const here = () => !moved.signal.aborted && current === index;
        if (here()) settle();
        // Two frames, so the browser has the last heights before the far channels go.
        requestAnimationFrame(() => requestAnimationFrame(() => {
          root.classList.remove("measured");
          // A browser that kept a guess has just changed the page's length. So land again now,
          // and once more after the channel above is drawn. With the heights kept, neither moves anything.
          const stay = here();
          if (stay) settle();
          requestAnimationFrame(() => {
            if (stay && !moved.signal.aborted) settle();
            moved.abort();
          });
        }));
      }));
    }
    settle();
  };

  // Each part of the set changes channel its own way: the shows on a picture tube, the films frame by frame, the rest with a camera.
  const shows = sections.findIndex((section) => section.id === "shows");
  const films = sections.findIndex((section) => section.id === "films");
  const final = sections.length - 1;
  const cutTo = (index: number) => (index < shows || index === final ? "camera" : index < films ? "tube" : "film");

  const tune = (index: number, { focus = false, bottom = false } = {}) => {
    const section = sections[index];
    if (!section) return;
    const next = index === current + 1;
    root.dataset.cut = cutTo(index);
    root.dataset.way = index < current ? "back" : "on";
    const go = () => {
      land(index, bottom || !next, bottom);
      show(index);
    };
    history.replaceState(null, "", `#${section.id}`);
    current = index;
    // One cut at a time, and never a string of flashes: quick presses just jump.
    running?.skipTransition();
    const rested = performance.now() - last > 600;
    last = performance.now();
    const cut = rested && "startViewTransition" in document && !calmed() && !still();
    if (cut) {
      const photo = bottom ? null : section.querySelector<HTMLImageElement>(".photo img");
      const started = document.startViewTransition(async () => {
        go();
        if (!photo) return;
        // The old channel stays up for a moment while the new picture arrives.
        photo.loading = "eager";
        await Promise.race([photo.decode().catch(() => {}), new Promise((done) => setTimeout(done, 250))]);
      });
      running = started;
      started.ready.catch(() => {}); // Skipping a cut rejects this. That is expected.
      started.finished.finally(() => { if (running === started) running = null; });
    } else go();
    if (focus) section.focus({ preventScroll: true });
  };

  const watcher = new IntersectionObserver((entries) => {
    // After a far jump the browser draws the skipped channels, and the page moves under the visitor. One batch can then say that
    // a channel arrived and also that it left again, so the last word on each one counts.
    const arrived = new Set<Element>();
    for (const { target, isIntersecting } of entries) {
      arrived.delete(target);
      if (isIntersecting) arrived.add(target);
    }
    const target = [...arrived].at(-1);
    if (!target) return;
    // The closing credits belong to the last channel, also when the End key skips past it.
    const at = sections.indexOf(target as HTMLElement);
    show(at < 0 ? sections.length - 1 : at);
  }, { rootMargin: "-50% 0px -50% 0px" });
  sections.forEach((section) => watcher.observe(section));
  watcher.observe(credits);

  // The button turns over only at the two ends of the page. In between it keeps its direction,
  // so scrolling up a little from the bottom doesn't offer the bottom again.
  let upward = false;
  const ends = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting, intersectionRatio } of entries) {
      if (target === lastCredit ? isIntersecting : intersectionRatio >= 0.95) upward = target === lastCredit;
    }
    far.classList.toggle("end", upward);
    far.setAttribute("aria-label", `Go to the ${upward ? "top" : "bottom"} of the page`);
    farWord.textContent = upward ? "Top" : "Bottom";
  }, { threshold: [0, 0.95] });
  ends.observe(firstPicture);
  ends.observe(lastCredit);

  down.addEventListener("click", () => tune(current - 1));
  up.addEventListener("click", () => tune(current + 1));
  far.addEventListener("click", () => (upward ? tune(0) : tune(final, { bottom: true })));
  // During a cut the buttons are a picture, so the page gets the click instead.
  root.addEventListener("click", (event) => {
    if (!running || event.target !== root) return;
    for (const button of [down, open, up, far, motion]) {
      const box = button.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) continue;
      running.skipTransition();
      button.click();
      return;
    }
  });
  open.addEventListener("click", () => guide.showModal());
  guide.addEventListener("click", (event) => {
    if (event.target === guide || (event.target as Element).closest("[data-close]")) guide.close();
  });
  document.addEventListener("click", (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const index = sections.findIndex((section) => `#${section.id}` === link.hash);
    if (index < 0) return;
    event.preventDefault();
    if (guide.open) guide.close();
    tune(index, { focus: true });
  });
  const linked = sections.findIndex((section) => `#${section.id}` === location.hash);
  if (linked > 0) {
    show(linked);
    land(linked, true);
  }
  // Someone edits the address, or opens a second link, while the page is already up.
  addEventListener("hashchange", () => tune(sections.findIndex((section) => `#${section.id}` === location.hash), { focus: true }));
  motion.addEventListener("click", () => {
    motion.setAttribute("aria-pressed", String(root.classList.toggle("still")));
    tellMotionChange();
  });
}
