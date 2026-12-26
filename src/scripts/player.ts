/** Trailers. Nothing is asked of YouTube until somebody presses a button, and closing the player removes it again. */
export function setUpPlayer() {
  const player = document.querySelector<HTMLDialogElement>("[data-player]");
  const screen = player?.querySelector("[data-screen]");
  if (!player || !screen) return;
  document.addEventListener("click", (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>("[data-video]");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.video}?autoplay=1&rel=0`;
    frame.title = link.dataset.title ?? "Trailer";
    frame.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    // YouTube refuses to play without knowing which site is asking.
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    screen.replaceChildren(frame);
    player.querySelector<HTMLAnchorElement>("[data-watch]")!.href = link.href;
    player.showModal();
  });
  player.addEventListener("click", (event) => {
    if (event.target === player || (event.target as Element).closest("[data-stop]")) player.close();
  });
  player.addEventListener("close", () => screen.replaceChildren());
}
