import { arc, block, cols, createStage, gap, press, rows, step, worlds, type World } from "../lib/stage";
import { letters, palette, sprites, type Sprite } from "../lib/sprites";
import { paintHouse, paintPalace, type Kit } from "./worlds";

/** What each machine says while it starts, and how long a visitor who picks nothing stays on it. */
const boot: Record<World, string> = { famicom: "PRESS START", dos: "C:\\>PRINCE", sims: "RETICULATING SPLINES" };
const stay = 420;
const booting = 34;

const floorHeight = 46;
const groundHeight = 15;
const mazeHeight = 19;
const fort = ["TT.BB.SS..BBWW.T", "TT.B...S.BB.WW.T", ".SSB..BB.BB....B"];

export function setUpStage(canvas: HTMLCanvasElement, button: HTMLButtonElement, score: HTMLElement, machines: HTMLButtonElement[]) {
  const context = canvas.getContext("2d", { alpha: false });
  // The games are painted on a tiny canvas, one dot for each big pixel, then copied to the screen in one go.
  const small = document.createElement("canvas");
  const pen = small.getContext("2d", { alpha: false });
  if (!context || !pen) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const stage = createStage();
  // A few ticks in, so the first picture already has everybody in place.
  for (let index = 0; index < 24; index += 1) step(stage);

  let scale = 3;
  let width = 130;
  let height = 140;
  let visible = true;
  let last = 0;
  let frame = 0;
  let world: World = "famicom";
  /** Ticks left of the start screen, ticks spent on this machine, and whether the visitor chose it. */
  let starting = 0;
  let spent = 0;
  let chosen = false;

  const box = (color: string, x: number, y: number, w: number, h: number) => {
    pen.fillStyle = color;
    pen.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  /** Each sprite is painted dot by dot once, in each color it needs, and copied after that. */
  const painted = new Map<string, HTMLCanvasElement>();
  const paintSprite = (name: Sprite, tint?: string) => {
    const sheet = document.createElement("canvas");
    sheet.width = Math.max(...sprites[name].map((line) => line.length));
    sheet.height = sprites[name].length;
    const brush = sheet.getContext("2d");
    sprites[name].forEach((line, row) => {
      for (let col = 0; col < line.length; col += 1) {
        const mark = line[col];
        if (mark === "." || !brush) continue;
        brush.fillStyle = tint && mark !== "W" && mark !== "K" ? tint : palette[mark];
        brush.fillRect(col, row, 1, 1);
      }
    });
    return sheet;
  };
  const draw = (name: Sprite, x: number, y: number, tint?: string) => {
    const key = `${name} ${tint ?? ""}`;
    let sheet = painted.get(key);
    if (!sheet) painted.set(key, (sheet = paintSprite(name, tint)));
    pen.drawImage(sheet, Math.round(x), Math.round(y));
  };
  /** One ten-pixel tile: trees, steel, brick, or water. */
  const tile = (mark: string, x: number, y: number) => {
    if (mark === "T") {
      box("#0f4a22", x, y, 10, 10);
      for (const [dx, dy] of [[1, 1], [6, 0], [3, 4], [8, 5], [0, 7], [5, 8]]) box("#2fa84f", x + dx, y + dy, 2, 2);
    } else if (mark === "S") {
      box("#8a8f98", x, y, 10, 10);
      box("#d6dae0", x + 1, y + 1, 7, 7);
      box("#f6f8fa", x + 3, y + 3, 3, 3);
    } else if (mark === "B") {
      box("#c8501e", x, y, 10, 10);
      for (let row = 0; row < 10; row += 5) {
        box("#5a1e0a", x, y + row + 4, 10, 1);
        box("#5a1e0a", x + (row ? 2 : 6), y + row, 1, 4);
      }
    } else if (mark === "W") {
      box("#2a4bd8", x, y, 10, 10);
      box("#7fb2ff", x + 1 + (Math.floor(stage.tick / 12) % 2) * 3, y + 2, 4, 1);
      box("#7fb2ff", x + 5 - (Math.floor(stage.tick / 12) % 2) * 3, y + 7, 4, 1);
    }
  };
  const words = (line: string, x: number, y: number, color: string) => [...line].forEach((letter, index) => [...letters[letter]].forEach((mark, dot) => {
    if (mark === "#") box(color, x + index * 4 + (dot % 3), y + Math.floor(dot / 3), 1, 1);
  }));
  /** A name on its own dark plate. Lines are centered on x. */
  const label = (lines: string[], x: number, y: number) => lines.forEach((line, row) => {
    const wide = line.length * 4 - 1;
    const left = Math.round(x - wide / 2);
    box("#05060f", left - 2, y + row * 6 - 1, wide + 4, 7);
    words(line, left, y + row * 6, "#fcfcfc");
  });
  const tall = (name: Sprite) => sprites[name].length;
  const kit: Kit = { box, draw, label, words };

  function paint() {
    if (!context) return;
    if (world === "dos") paintPalace(kit, stage, width, height);
    else if (world === "sims") paintHouse(kit, stage, width, height);
    else paintLevel();
    if (starting) paintStart();
    context.imageSmoothingEnabled = false;
    context.drawImage(small, 0, 0, width * scale, height * scale);
  }

  /** The start screen types one line, then falls away in blocks. */
  function paintStart() {
    const size = 10;
    const left = Math.max(0, Math.min(1, starting / 14));
    for (let row = 0; row * size < height; row += 1) for (let col = 0; col * size < width; col += 1) {
      if (Math.abs(Math.sin(row * 12.9898 + col * 78.233) * 43758.5453) % 1 < left) box(world === "sims" ? "#1c2f78" : "#05060f", col * size, row * size, size, size);
    }
    if (starting < 12) return;
    const line = boot[world].slice(0, Math.ceil((booting - starting) * 1.4));
    const x = Math.round(width / 2 - boot[world].length * 2);
    const y = Math.round(height / 2) - 3;
    words(line, x, y, world === "dos" ? "#c9ced8" : "#fcfcfc");
    if (starting % 6 < 3) box("#fcfcfc", x + line.length * 4, y, 3, 5);
  }

  function paintLevel() {
    box("#05060f", 0, 0, width, height);
    const { tick } = stage;
    const ground = height - groundHeight;
    const horizon = height - floorHeight;
    const center = Math.floor(width / 2);
    // Three pixels a block on a phone, four when there is room beside the sign.
    const cell = width < 190 ? 3 : 4;
    const wallWidth = cols * cell;
    const wallHeight = rows * cell;
    const wallLeft = center - Math.floor(wallWidth / 2);
    const tankTop = horizon - 13;
    const wallTop = tankTop - 3 - wallHeight;
    const mazeTop = wallTop - 5 - mazeHeight;

    // Stars, then the formation and the ship that hunts it.
    for (let index = 0; index < width / 3; index += 1) {
      // Scrambled, so they never line up into diagonals.
      const x = Math.floor(Math.abs(Math.sin(index * 12.9898) * 43758.5453) % 1 * width);
      const y = Math.floor(Math.abs(Math.sin(index * 78.233) * 24634.6345) % 1 * mazeTop + tick / (2 + (index % 3))) % Math.max(1, mazeTop);
      box(["#fcfcfc", "#3aa7ff", "#e4322b", "#6d6f86"][index % 4], x, y, 1, 1);
    }
    const flyers = Math.min(8, Math.floor((width - 14) / 15));
    const sway = Math.round(Math.sin(tick / 16) * 4);
    const flyerLeft = center - Math.floor((flyers * 15 - 4) / 2) + sway;
    const flyerTop = Math.max(9, mazeTop - 38);
    const target = (stage.hit.index + 3) % 8 % flyers;
    const shipX = flyerLeft + target * 15;
    for (let index = 0; index < flyers; index += 1) {
      const x = flyerLeft + index * 15;
      if (stage.hit.wait && index === stage.hit.index % flyers) {
        if (stage.hit.wait > 32) for (const [dx, dy] of [[1, 0], [8, 1], [4, 4], [0, 6], [9, 6]]) box("#fcd116", x + dx, flyerTop + dy, 2, 2);
      } else draw(index % 2 ? "wasp" : "moth", x, flyerTop + (Math.floor(tick / 14) + index) % 2);
    }
    draw("ship", shipX, mazeTop - 13);
    label(["GALAGA"], center, flyerTop - 8);
    if (stage.shot > 1) box("#fcfcfc", shipX + 5, flyerTop + 8 + stage.shot, 1, 4);

    // The corridor.
    for (const y of [mazeTop, mazeTop + mazeHeight - 2]) {
      box("#2a4bd8", 0, y, width, 2);
      for (let x = 12; x < width; x += 40) box("#05060f", x, y, 7, 2);
    }
    const lane = mazeTop + 5;
    // Each one wraps alone, so somebody is always in the corridor and the muncher never leaves.
    const lap = width + 13;
    const wrap = (x: number) => ((((x + 12) % lap) + lap) % lap) - 12;
    const chomp = wrap(tick * 0.8 + 60);
    for (let x = 4; x < width; x += 8) if (x > chomp + 6) box("#f6b98a", x, lane + 4, 2, 2);
    draw(Math.floor(tick / 4) % 2 ? "chompOpen" : "chompShut", chomp, lane);
    ["#e4322b", "#f08a24", "#b06cf0"].forEach((color, index) => draw("bug", wrap(chomp - 20 - index * 14 - (stage.power ? 4 : 0)), lane, stage.power ? "#2a4bd8" : color));

    label(["PAC-MAN"], 20, mazeTop - 2);

    // The sign, the tank under it, and a fort at the sides.
    for (const [shade, shift] of [["#8a2f0c", 1], ["#fcd116", 0]] as const) {
      for (let row = 0; row < rows; row += 1) for (let col = 0; col < cols; col += 1) if (block(row, col)) box(shade, wallLeft + col * cell + shift, wallTop + row * cell + shift, cell, cell);
    }
    if (stage.lit.wait) box("#fcfcfc", wallLeft + stage.lit.col * cell, wallTop + stage.lit.row * cell, cell, cell);
    for (let side = 0; side < 2; side += 1) {
      for (let col = 0; col * 10 < width / 2; col += 1) {
        const x = side ? wallLeft + wallWidth + 9 + col * 10 : wallLeft - 19 - col * 10;
        for (let row = 0; row < fort.length; row += 1) tile(fort[row][(col + side * 4) % fort[row].length], x, wallTop - 1 + row * 10);
      }
    }
    const tankX = wallLeft + stage.tank.x * cell - 5;
    draw("tank", tankX, tankTop);
    label(["BATTLE", "CITY"], wallLeft < 36 ? 14 : wallLeft - 21, tankTop);
    if (stage.shell) box("#fcfcfc", wallLeft + stage.shell.x * cell - 1, wallTop + wallHeight - stage.shell.y * cell, 2, 3);

    // The ground: things Juan Karlo cares about pass in the distance.
    box("#231a4a", 0, horizon, width, floorHeight);
    const scenery: Sprite[] = ["chapel", "computer", "book", "tv", "stage"];
    const spread = Math.max(200, width + 40);
    scenery.forEach((name, index) => {
      const x = ((index * spread) / scenery.length - tick * 0.25) % spread;
      draw(name, (x < -16 ? x + spread : x), ground - 9 - tall(name));
    });
    box("#6c4bd1", 0, ground - 9, width, 9);
    box("#8d6cf0", 0, ground - 9, width, 1);
    box("#c8501e", 0, ground, width, groundHeight);
    for (let x = -(tick % 12); x < width; x += 12) box("#5a1e0a", x, ground, 1, groundHeight);
    box("#f0a070", 0, ground, width, 1);

    // Each game keeps its own scenery: hills, a big top, a mountain.
    const third = width / 3;
    const back = ground - 9;
    for (const [x, tallness] of [[third * 0.15, 9], [third * 0.62, 14]]) {
      for (let row = 0; row < tallness; row += 1) box(row < 1 ? "#5fd07a" : "#2fa84f", x + (tallness - row) / 2 - row * 0.6, back - tallness + row, Math.round(8 + row * 2.2), 1);
    }
    const tent = Math.round(third * 1.5);
    for (let row = 0; row < 20; row += 1) {
      const half = row < 12 ? 2 + row * 1.7 : 19;
      for (let x = -Math.round(half); x < half; x += 1) box(Math.floor((x + 40) / 5) % 2 ? "#e4322b" : "#fcfcfc", tent + x, back - 20 + row, 1, 1);
    }
    box("#fcd116", tent, back - 24, 4, 3);
    const peak = Math.round(third * 2.5);
    for (let row = 0; row < 22; row += 1) box(row < 6 ? "#fcfcfc" : "#3a5fc4", peak - 3 - row * 1.1, back - 22 + row, Math.round(6 + row * 2.2), 1);

    // Runner, circus rider, and the two fighters share it.
    const runnerX = Math.round(third * 0.3) - 5;
    const reach = Math.min(1, third / 60);
    const blockX = runnerX + 1 + stage.block * reach;
    if (stage.block < gap * 0.6 && blockX < third + 4) {
      box("#fcd116", blockX, ground - 28, 8, 8);
      box("#a8541c", blockX + 2, ground - 26, 4, 4);
      box("#2fa84f", blockX - 1, ground - 8, 10, 3);
      box("#1f7d3a", blockX, ground - 5, 8, 5);
    }
    if (stage.coin) box("#fcd116", runnerX + 4, ground - 32 - (16 - stage.coin) / 2, 3, 5);
    draw(stage.jump || Math.floor(tick / 5) % 2 ? "run1" : "run2", runnerX, ground - 12 - arc(stage.jump) * 14);

    const riderX = Math.round(third * 1.3) - 7;
    const ringX = riderX + 6 + stage.ring * reach;
    if (stage.ring < gap * 0.6 && ringX < third * 2 + 2) {
      const flame = Math.floor(tick / 4) % 2 ? "#fcd116" : "#f08a24";
      for (let turn = 0; turn < 16; turn += 1) {
        const angle = (turn / 16) * Math.PI * 2;
        box(turn % 2 ? flame : "#e4322b", ringX + Math.cos(angle) * 6, ground - 19 + Math.sin(angle) * 12, 2, 2);
      }
      box("#d6dae0", ringX, ground - 6, 1, 6);
    }
    draw("rider", riderX, ground - 13 - arc(stage.leap) * 10);

    const fightX = Math.round(third * 2.5) - 12;
    const kicking = stage.kick > 4;
    draw(kicking ? "kick" : "stand", fightX, ground - 13);
    draw("rival", fightX + 13 + (kicking ? 3 : 0), ground - 13);
    if (kicking) box("#fcfcfc", fightX + 11, ground - 9, 3, 3);
    label(["SUPER", "MARIO"], third * 0.5, ground + 3);
    label(["CIRCUS", "CHARLIE"], third * 1.5, ground + 3);
    label(["KARATEKA"], third * 2.5, ground + 5);
  }

  function choose(next: World) {
    world = next;
    spent = 0;
    starting = running() ? booting : 0;
    for (const machine of machines) machine.setAttribute("aria-pressed", String(machine.dataset.world === next));
    paint();
  }

  function resize() {
    const { clientWidth, clientHeight } = canvas;
    const ratio = Math.min(2, Math.max(1, Math.round(devicePixelRatio)));
    // Whole screen pixels only: every sprite pixel is the same size.
    scale = Math.max(2, Math.floor(Math.min(clientWidth / 120, clientHeight / 160) * ratio));
    width = Math.ceil((clientWidth * ratio) / scale);
    height = Math.ceil((clientHeight * ratio) / scale);
    canvas.width = clientWidth * ratio;
    canvas.height = clientHeight * ratio;
    small.width = width;
    small.height = height;
    paint();
  }

  const running = () => visible && !calm.matches && !document.hidden && !document.documentElement.classList.contains("still");
  function loop(time: number) {
    frame = 0;
    if (!running()) return;
    if (time - last >= 33) {
      last = time;
      if (starting) starting -= 1;
      else step(stage);
      spent += 1;
      if (!chosen && spent > stay) choose(worlds[(worlds.indexOf(world) + 1) % worlds.length]);
      paint();
    }
    frame = requestAnimationFrame(loop);
  }
  const wake = () => {
    if (!frame && running()) frame = requestAnimationFrame(loop);
  };

  for (const machine of machines) machine.addEventListener("click", () => {
    chosen = true;
    choose(machine.dataset.world as World);
  });
  button.addEventListener("click", () => {
    chosen = true;
    press(stage);
    // With motion off, one press still shows its result as a still picture.
    if (!running()) {
      for (let index = 0; index < 11; index += 1) step(stage);
      paint();
    }
    score.textContent = String(stage.score).padStart(5, "0");
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  }).observe(canvas);
  new ResizeObserver(resize).observe(canvas);
  document.addEventListener("visibilitychange", wake);
  document.addEventListener("motionchange", wake);
  calm.addEventListener("change", wake);
  resize();
  wake();
}
