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

export function setUpAir() {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  if (calm.matches) return;
  const wrap = (value: number, size: number) => ((value % size) + size) % size;

  for (const [where, air] of scenes) {
    const scene = document.querySelector(where);
    if (!scene) continue;
    const canvas = document.createElement("canvas");
    canvas.className = "specks";
    canvas.ariaHidden = "true";
    const pen = canvas.getContext("2d");
    if (!pen) continue;
    let specks: { x: number; y: number; near: number; turn: number }[] = [];
    let speck: HTMLCanvasElement | undefined;
    let [wide, high, before, moved, scrolled, frame, visible] = [0, 0, 0, 0, 0, 0, false];

    const draw = (now: number) => {
      const passed = Math.min(now - before, 50) / 1000;
      before = now;
      // Scrolling stirs the air: the near specks go past faster than the picture does.
      moved += (scrolled - scrollY) * 0.25;
      scrolled = scrollY;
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
      frame = requestAnimationFrame(draw);
    };
    const update = () => {
      const run = visible && !document.hidden && !calm.matches && !document.documentElement.classList.contains("still");
      if (run && !frame) {
        before = performance.now();
        scrolled = scrollY;
        frame = requestAnimationFrame(draw);
      } else if (!run && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    const fit = () => {
      wide = canvas.width = canvas.clientWidth;
      high = canvas.height = canvas.clientHeight;
      const count = wide < 960 ? air.count / 2 : air.count;
      // Most specks are far away. A few are close.
      specks = Array.from({ length: count }, () => ({ x: Math.random() * (wide + 40), y: Math.random() * (high + 40), near: Math.random() ** 2, turn: Math.random() * 60 }));
    };

    scene.append(canvas);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      speck ??= dot(air.color);
      if (visible && (canvas.clientWidth !== wide || canvas.clientHeight !== high)) fit();
      update();
    }).observe(canvas);
    addEventListener("resize", () => { if (visible) fit(); });
    document.addEventListener("visibilitychange", update);
    document.addEventListener("motionchange", update);
  }
}
