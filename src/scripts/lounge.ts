/** The TV in the lounge shows whichever title has the attention: under the mouse, in focus, or, on a phone, just below the set. */
export function setUpLounge(lounge: HTMLElement) {
  const screens = new Map([...lounge.querySelectorAll<HTMLElement>("[data-screen]")].map((screen) => [screen.dataset.screen, screen]));
  const titles = [...lounge.querySelectorAll<HTMLElement>("[data-tune]")];
  let on: string | undefined;

  const tune = (title: HTMLElement) => {
    const { tune: id } = title.dataset;
    if (!id || id === on) return;
    on = id;
    for (const [key, screen] of screens) screen.classList.toggle("live", key === id);
    for (const other of titles) other.classList.toggle("tuned", other === title);
  };

  for (const title of titles) {
    title.addEventListener("pointerenter", (event) => { if (event.pointerType === "mouse") tune(title); });
    title.addEventListener("focus", () => tune(title));
  }
  if (titles[0]) tune(titles[0]);

  // One column under the set: the title that slides past the middle of what is left of the screen is on.
  if (matchMedia("(max-width: 59.99rem)").matches) {
    const watcher = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) tune(entry.target as HTMLElement);
    }, { rootMargin: "-66% 0px -33% 0px" });
    titles.forEach((title) => watcher.observe(title));
  }
}
