/** Six games on one level. This file has the rules; src/scripts/stage.ts draws them. */
const sign = [
  "#...#.####.#....###..##..#...#.####",
  "#...#.#....#...#....#..#.##.##.#...",
  "#...#.#....#...#....#..#.#.#.#.#...",
  "#.#.#.###..#...#....#..#.#.#.#.###.",
  "#.#.#.#....#...#....#..#.#...#.#...",
  "##.##.#....#...#....#..#.#...#.#...",
  "#...#.####.####.###..##..#...#.####",
];

export const cols = sign[0].length;
export const rows = sign.length;
/** One block of the word WELCOME. The tank can light it up, and it never breaks. */
export const block = (row: number, col: number) => sign[row]?.[col] === "#";
/** Ticks in one jump, and the distance between two obstacles. */
export const air = 22;
export const gap = 90;

export interface Stage {
  tick: number;
  score: number;
  /** The tank and its shell move in blocks: across the sign, and up from its foot. */
  tank: { x: number; dir: 1 | -1 };
  shell: { x: number; y: number } | null;
  /** The block that was hit last, and how long it stays lit. */
  lit: { row: number; col: number; wait: number };
  /** Ticks left on each action. */
  shot: number;
  power: number;
  jump: number;
  leap: number;
  kick: number;
  coin: number;
  /** Which flyer was hit, and how long until it is back. */
  hit: { index: number; wait: number };
  /** Distance to the next block and the next ring of fire. */
  block: number;
  ring: number;
}

export function createStage(): Stage {
  return {
    tick: 0, score: 0, tank: { x: 3, dir: 1 }, shell: null, lit: { row: 0, col: 0, wait: 0 },
    shot: 0, power: 0, jump: 0, leap: 0, kick: 0, coin: 0, hit: { index: 0, wait: 0 }, block: 34, ring: 40,
  };
}

/** Height of a jump, from 0 to 1. */
export const arc = (left: number) => (left > 0 ? Math.sin((left / air) * Math.PI) : 0);

function fire(stage: Stage) {
  stage.shell ??= { x: stage.tank.x, y: 0 };
}

/** A second press on the way down turns the fall into a new jump from the same height. */
const again = (left: number) => (left === 0 ? air : left < air / 2 ? air - left : left);

/** One button. Everybody on the level answers it. */
export function press(stage: Stage) {
  fire(stage);
  stage.jump = again(stage.jump);
  stage.leap = again(stage.leap);
  stage.kick ||= 18;
  stage.shot ||= 12;
  stage.power = 70;
  stage.score += 10;
}

export function step(stage: Stage) {
  stage.tick += 1;
  for (const key of ["shot", "power", "jump", "leap", "kick", "coin"] as const) if (stage[key]) stage[key] -= 1;

  const { tank } = stage;
  tank.x += tank.dir * 0.17;
  if (tank.x <= 0 || tank.x >= cols) {
    tank.dir = tank.x <= 0 ? 1 : -1;
    tank.x = Math.min(cols, Math.max(0, tank.x));
  }
  if (stage.lit.wait) stage.lit.wait -= 1;
  if (stage.shell) {
    stage.shell.y += 0.9;
    const col = Math.min(cols - 1, Math.floor(stage.shell.x));
    const row = rows - 1 - Math.floor(stage.shell.y);
    if (row < 0) stage.shell = null;
    else if (block(row, col)) {
      stage.lit = { row, col, wait: 10 };
      stage.score += 5;
      stage.shell = null;
    }
  }

  if (stage.hit.wait) stage.hit.wait -= 1;
  if (stage.shot === 1) {
    stage.hit = { index: (stage.hit.index + 3) % 8, wait: 40 };
    stage.score += 20;
  }

  // Nobody needs to press anything. The level plays itself.
  stage.block -= 1;
  stage.ring -= 1;
  if (stage.block === 11) stage.jump = air;
  if (stage.ring === 11) stage.leap = air;
  if (stage.block === 0) stage.coin = 16;
  if (stage.block < -14) stage.block += gap;
  if (stage.ring < -14) stage.ring += gap;
  if (stage.tick % 38 === 0) fire(stage);
  if (stage.tick % 64 === 20) stage.shot ||= 12;
  if (stage.tick % 90 === 50) stage.kick ||= 18;
}
