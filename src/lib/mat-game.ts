// Rules for the playable mat. No DOM here, so the tests can run it directly.
export type Direction = "up" | "down" | "left" | "right";
export type Status = "ready" | "playing" | "paused" | "won" | "lost";

export const COLS = 11;
export const ROWS = 14;
const HOME_ROW = 1;
const FIRST_ROW = 3;
const START = { x: 5, y: 13 };
const steps: Record<Direction, [number, number]> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

// # steel, b brick, . seed. The rows above FIRST_ROW belong to the moths.
const map = [
  "           ",
  "           ",
  "           ",
  "...........",
  ".##.bbb.##.",
  ".#.......#.",
  ".b.#.#.#.b.",
  "...#...#...",
  ".#...b...#.",
  ".#b#.#.#b#.",
  "...........",
  ".##.b#b.##.",
  ".#..b.b..#.",
  "...........",
];

export interface Moth { home: number; x: number; y: number; diving: boolean; away: number }
export interface Game {
  status: Status;
  grid: string[][];
  player: { x: number; y: number; facing: Direction };
  shot?: { x: number; y: number; facing: Direction };
  moths: Moth[];
  lives: number;
  seeds: number;
  tick: number;
  safe: number;
}

export function createGame(): Game {
  const grid = map.map((line) => [...line]);
  const player = { ...START, facing: "up" as Direction };
  grid[player.y][player.x] = " ";
  return {
    status: "ready",
    grid,
    player,
    moths: [2, 4, 6, 8].map((home) => ({ home, x: home, y: HOME_ROW, diving: false, away: 0 })),
    lives: 3,
    seeds: grid.flat().filter((cell) => cell === ".").length,
    tick: 0,
    safe: 0,
  };
}

const solid = (game: Game, x: number, y: number) => {
  const cell = game.grid[y]?.[x];
  return cell === undefined || cell === "#" || cell === "b";
};

export function move(game: Game, facing: Direction): void {
  if (game.status !== "playing") return;
  game.player.facing = facing;
  const x = game.player.x + steps[facing][0];
  const y = game.player.y + steps[facing][1];
  if (y < FIRST_ROW || solid(game, x, y)) return;
  game.player.x = x;
  game.player.y = y;
  if (game.grid[y][x] === ".") {
    game.grid[y][x] = " ";
    game.seeds -= 1;
    if (game.seeds === 0) game.status = "won";
  }
  touch(game);
}

export function fire(game: Game): void {
  if (game.status === "playing" && !game.shot) game.shot = { ...game.player };
}

function hitMoth(game: Game): boolean {
  const moth = game.moths.find((item) => item.away === 0 && item.x === game.shot?.x && item.y === game.shot?.y);
  if (!moth) return false;
  Object.assign(moth, { x: moth.home, y: HOME_ROW, diving: false, away: 60 });
  game.shot = undefined;
  return true;
}

function flyShot(game: Game): void {
  // Two cells a tick, checked one at a time so nothing is skipped.
  for (let step = 0; step < 2 && game.shot; step += 1) {
    game.shot.x += steps[game.shot.facing][0];
    game.shot.y += steps[game.shot.facing][1];
    const { x, y } = game.shot;
    if (hitMoth(game)) return;
    if (solid(game, x, y)) {
      if (game.grid[y]?.[x] === "b") game.grid[y][x] = " ";
      game.shot = undefined;
    }
  }
}

function touch(game: Game): void {
  if (game.safe > 0 || game.status !== "playing") return;
  if (!game.moths.some((moth) => moth.away === 0 && moth.x === game.player.x && moth.y === game.player.y)) return;
  game.lives -= 1;
  game.safe = 20;
  if (game.lives === 0) game.status = "lost";
}

export function tick(game: Game): void {
  if (game.status !== "playing") return;
  game.tick += 1;
  if (game.safe > 0) game.safe -= 1;
  flyShot(game);
  for (const moth of game.moths) if (moth.away > 0) moth.away -= 1;
  if (game.tick % 24 === 0 && !game.moths.some((moth) => moth.diving)) {
    const resting = game.moths.filter((moth) => moth.away === 0);
    const diver = resting[Math.floor(game.tick / 24) % Math.max(resting.length, 1)];
    if (diver) diver.diving = true;
  }
  if (game.tick % 2 === 0) {
    for (const moth of game.moths) {
      if (!moth.diving) continue;
      moth.y += 1;
      // It follows the player on the way down, then commits near the bottom.
      if (moth.y < 9 && moth.y % 2 === 0) moth.x += Math.sign(game.player.x - moth.x);
      if (moth.y >= ROWS) Object.assign(moth, { x: moth.home, y: HOME_ROW, diving: false });
    }
  }
  if (game.shot) hitMoth(game);
  touch(game);
}
