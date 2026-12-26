/** What hangs in the air of a scene. It keeps a set alive while you read, and it reacts when you scroll past. */
interface Air {
  color: string;
  /** How many on a desktop. A phone gets half. */
  count: number;
  /** Pixels, for the closest ones. */
  size: number;
  /** Pixels a second, across and down. */
  drift: [number, number];
  sway: number;
  /** 0 glows evenly, 1 goes fully dark between glints. */
  glint: number;
}

const motes: Air = { color: "255 224 168", count: 70, size: 5, drift: [5, -7], sway: 14, glint: 0.7 };
const chalk: Air = { color: "240 244 240", count: 60, size: 4, drift: [3, 9], sway: 10, glint: 0.5 };
const pollen: Air = { color: "255 246 176", count: 60, size: 6, drift: [22, -4], sway: 18, glint: 0.6 };
const scenes: [string, Air][] = [
  [".street", { color: "255 214 150", count: 60, size: 5, drift: [26, -5], sway: 12, glint: 0.6 }],
  // Street lights a long way off, out of focus.
  [".porch", { color: "255 190 104", count: 34, size: 26, drift: [4, -5], sway: 30, glint: 0.7 }],
  [".grace > .scene", motes],
  ["#faith-childhood > .scene", { ...motes, color: "255 190 96", drift: [2, -16] }],
  [".keynote > .scene", { ...motes, color: "170 196 255", count: 50 }],
  [".lesson > .scene", chalk],
  [".reader > .scene", motes],
  ["#stranger-things > .scene", { color: "206 222 232", count: 130, size: 8, drift: [-12, 15], sway: 26, glint: 0.4 }],
  ["#wonder-years > .scene", motes],
  [".set > .scene", motes],
  [".canola", pollen],
  [".campfire", { color: "255 138 40", count: 70, size: 5, drift: [8, -74], sway: 22, glint: 0.9 }],
  ["#crater > .scene", { color: "214 226 238", count: 50, size: 3, drift: [-7, 2], sway: 4, glint: 0.3 }],
  [".painting", motes],
  [".cosmos", { color: "232 208 164", count: 120, size: 4, drift: [-34, 5], sway: 12, glint: 0.4 }],
  [".library > .scene", motes],
  // Rain in the first dream, snow in the last: both only fall.
  [".dream", { color: "214 228 236", count: 130, size: 4, drift: [-14, 120], sway: 8, glint: 0.3 }],
  ["#jack > .scene", pollen],
  [".sky", { color: "255 226 138", count: 90, size: 6, drift: [10, 20], sway: 20, glint: 1 }],
];

/** One soft dot, drawn once. Copying it is much cheaper than a gradient for every speck. */
function dot(color: string) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 32;
  const pen = canvas.getContext("2d");
  if (!pen) return canvas;
  const glow = pen.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, `rgb(${color})`);
  glow.addColorStop(0.35, `rgb(${color} / 0.55)`);
  glow.addColorStop(1, `rgb(${color} / 0)`);
  pen.fillStyle = glow;
  pen.fillRect(0, 0, 32, 32);
  return canvas;
}

/** Dust drifts slowly, so 30 frames a second look the same as 120 and cost a quarter. */
const beat = 1000 / 30;
/** Soft dots don't need every pixel of a large screen. This keeps one canvas at 2 MB or less. */
const most = 500_000;

export function setUpAir() {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  if (calm.matches) return;
  const wrap = (value: number, size: number) => ((value % size) + size) % size;

  // One clock for every scene. It stops when no scene is on screen.
  const live = new Set<(now: number, passed: number, stirred: number) => void>();
  let [frame, before, scrolled] = [0, 0, 0];
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    // A little early is fine. Otherwise a 60 Hz screen would skip two frames out of three.
    if (now - before < beat - 4) return;
    const passed = Math.min(now - before, 50) / 1000;
    const y = scrollY;
    for (const draw of live) draw(now, passed, scrolled - y);
    before = now;
    scrolled = y;
  };
  const update = () => {
    const run = live.size > 0 && !document.hidden && !calm.matches && !document.documentElement.matches(".still, .light");
    if (run && !frame) {
      before = performance.now();
      scrolled = scrollY;
      frame = requestAnimationFrame(tick);
    } else if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  for (const [where, air] of scenes) {
    const scene = document.querySelector(where);
    if (!scene) continue;
    const canvas = document.createElement("canvas");
    canvas.className = "specks";
    canvas.ariaHidden = "true";
    canvas.width = canvas.height = 0;
    const pen = canvas.getContext("2d");
    if (!pen) continue;
    let specks: { x: number; y: number; near: number; turn: number }[] = [];
    let speck: HTMLCanvasElement | undefined;
    let [wide, high, moved] = [0, 0, 0];

    const draw = (now: number, passed: number, stirred: number) => {
      // Scrolling stirs the air: the near specks go past faster than the picture does.
      moved += stirred * 0.25;
      pen.clearRect(0, 0, wide, high);
      for (const one of specks) {
        const speed = 0.4 + one.near;
        one.x += air.drift[0] * speed * passed;
        one.y += air.drift[1] * speed * passed;
        const time = now / 1000 + one.turn;
        const size = air.size * (0.35 + one.near) * 2;
        pen.globalAlpha = (0.25 + one.near * 0.6) * (1 - air.glint * (0.5 + 0.5 * Math.sin(time * (0.7 + one.near))));
        pen.drawImage(speck!, wrap(one.x + Math.sin(time * 0.6) * air.sway, wide + 40) - 20, wrap(one.y + moved * one.near, high + 40) - 20, size, size);
      }
    };
    const fit = (width: number, height: number) => {
      if (!width || !height) return;
      const shrink = Math.min(1, Math.sqrt(most / (width * height)));
      canvas.width = Math.ceil(width * shrink);
      canvas.height = Math.ceil(height * shrink);
      pen.scale(shrink, shrink);
      if (width === wide && height === high) return;
      [wide, high] = [width, height];
      const count = wide < 960 ? air.count / 2 : air.count;
      // Most specks are far away. A few are close.
      specks = Array.from({ length: count }, () => ({ x: Math.random() * (wide + 40), y: Math.random() * (high + 40), near: Math.random() ** 2, turn: Math.random() * 60 }));
    };

    scene.append(canvas);
    // Only a real change of size counts. A phone also reports a resize each time its address bar slides away.
    const resized = new ResizeObserver(() => {
      if (live.has(draw) && (canvas.clientWidth !== wide || canvas.clientHeight !== high)) fit(canvas.clientWidth, canvas.clientHeight);
    });
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !document.documentElement.classList.contains("light")) {
        speck ??= dot(air.color);
        fit(canvas.clientWidth, canvas.clientHeight);
        resized.observe(canvas);
        live.add(draw);
      } else {
        live.delete(draw);
        resized.disconnect();
        // An empty canvas hands its memory back. Safari closes a page that keeps too much of it.
        canvas.width = canvas.height = 0;
      }
      update();
    }).observe(canvas);
  }
  document.addEventListener("visibilitychange", update);
  document.addEventListener("motionchange", () => {
    // A device that can't keep up gets clean air, and the canvases give their memory back.
    if (document.documentElement.classList.contains("light")) {
      live.clear();
      for (const canvas of document.querySelectorAll<HTMLCanvasElement>(".specks")) canvas.width = canvas.height = 0;
    }
    update();
  });
}
