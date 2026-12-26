/** Six games on one level. This file has the rules; src/scripts/stage.ts draws them. */
const letters = [
  "....#.#.#.###.##...",
  "....#.#.#.#.#.#.#..",
  "....#.#.#.###.#.#..",
  "..#.#.#.#.#.#.#.#..",
  "..###.###.#.#.#.#..",
  "...................",
  "#.#.###.##..#...###",
  "#.#.#.#.#.#.#...#.#",
  "##..###.##..#...#.#",
  "#.#.#.#.#.#.#...#.#",
  "#.#.#.#.#.#.###.###",
];

export const cell = 4;
export const wallWidth = letters[0].length * cell;
export const wallHeight = letters.length * cell;
/** Ticks in one jump, and the distance between two obstacles. */
export const air = 22;
export const gap = 90;
const wall = () => letters.map((line) => [...line].map((mark) => mark === "#"));
const total = letters.join("").split("#").length - 1;

export interface Stage {
  tick: number;
  score: number;
  wall: boolean[][];
  bricks: number;
  tank: { x: number; dir: 1 | -1 };
  /** Shell position inside the wall, in pixels up from its foot. */
  shell: { x: number; y: number } | null;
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
    tick: 0, score: 0, wall: wall(), bricks: total, tank: { x: 12, dir: 1 }, shell: null,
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
  tank.x += tank.dir * 0.6;
  if (tank.x <= 0 || tank.x >= wallWidth) {
    tank.dir = tank.x <= 0 ? 1 : -1;
    tank.x = Math.min(wallWidth, Math.max(0, tank.x));
  }
  if (stage.shell) {
    stage.shell.y += 3;
    const col = Math.min(letters[0].length - 1, Math.floor(stage.shell.x / cell));
    const row = letters.length - 1 - Math.floor(stage.shell.y / cell);
    if (row < 0) stage.shell = null;
    else if (stage.wall[row][col]) {
      stage.wall[row][col] = false;
      stage.bricks -= 1;
      stage.score += 5;
      stage.shell = null;
    }
  }
  // The letters stay readable: the wall is rebuilt before it falls apart.
  if (stage.bricks < total * 0.8) {
    stage.wall = wall();
    stage.bricks = total;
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
