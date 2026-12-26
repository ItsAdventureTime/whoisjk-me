import { arc, roof, type Stage } from "../lib/stage";
import type { Sprite } from "../lib/sprites";

/** The drawing tools stage.ts hands over. One unit is one big pixel. */
export interface Kit {
  box: (color: string, x: number, y: number, w: number, h: number) => void;
  draw: (name: Sprite, x: number, y: number, tint?: string) => void;
  label: (lines: string[], x: number, y: number) => void;
  /** Words without a plate behind them, from the left. */
  words: (line: string, x: number, y: number, color: string) => void;
}
type Point = [number, number];

/** Fills a shape row by row, so a slanted wall keeps the same hard pixels as a sprite. */
function shape({ box }: Kit, color: string, points: Point[]) {
  const ys = points.map(([, y]) => y);
  for (let y = Math.floor(Math.min(...ys)); y < Math.max(...ys); y += 1) {
    const cuts: number[] = [];
    points.forEach(([x1, y1], index) => {
      const [x2, y2] = points[(index + 1) % points.length];
      if (y1 <= y + 0.5 !== y2 <= y + 0.5) cuts.push(x1 + ((y + 0.5 - y1) / (y2 - y1)) * (x2 - x1));
    });
    if (cuts.length < 2) continue;
    const from = Math.round(Math.min(...cuts));
    const to = Math.round(Math.max(...cuts));
    if (to > from) box(color, from, y, to - from, 1);
  }
}

const loop = (value: number, size: number) => ((value % size) + size) % size;
/** The same scramble everywhere, so nothing lines up. */
const scatter = (index: number) => Math.abs(Math.sin(index * 12.9898) * 43758.5453) % 1;

/** MS-DOS. Above: the rooftops of Prince of Persia 2. Below: the dungeon of the first one. */
export function paintPalace(kit: Kit, { tick, palace }: Stage, width: number, height: number) {
  const { box, draw, label, words } = kit;
  const eaves = Math.round(height * 0.46);
  const floor = height - 17;

  // Night over the city, four flat blues, the way a VGA screen did it.
  ["#0a0f38", "#121a56", "#1c2a78", "#2c429c"].forEach((blue, index) => box(blue, 0, Math.round((eaves / 4) * index), width, Math.ceil(eaves / 4)));
  for (let index = 0; index < width / 5; index += 1) box(index % 3 ? "#8fa8ff" : "#fcfcfc", scatter(index) * width, scatter(index + 40) * eaves * 0.6, 1, 1);
  const moon = Math.round(width * 0.84);
  for (let row = -7; row <= 7; row += 1) {
    const half = Math.round(Math.sqrt(52 - row * row));
    if (half > 0) box("#fff3c4", moon - half, 17 + row, half * 2, 1);
  }
  for (const [dx, dy] of [[-3, -2], [2, 1], [-1, 4]]) box("#e6cf8c", moon + dx, 17 + dy, 2, 2);

  // Domes and towers, then the sea with the ship the prince is running for.
  for (let index = 0; index * 34 < width + 34; index += 1) {
    const x = Math.round(index * 34 - loop(tick * 0.12, 34));
    const tall = 14 + Math.round(scatter(Math.floor(index + tick * 0.12 / 34) + 7) * 14);
    const top = eaves - 9 - tall;
    box("#0c1444", x, top + 8, 18, tall);
    shape(kit, "#0c1444", [[x + 1, top + 8], [x + 1, top + 4], [x + 9, top - 5], [x + 17, top + 4], [x + 17, top + 8]]);
    box("#0c1444", x + 24, top - 4, 4, tall + 12);
    box("#0c1444", x + 23, top - 6, 6, 3);
    box("#ffcf6b", x + 7, top + 13, 3, 4);
  }
  box("#123a86", 0, eaves - 10, width, 10);
  for (let x = 0; x < width; x += 9) box("#5f8fe0", loop(x * 1.7 - tick * 0.3, width), eaves - 9 + (x % 4) * 2, 4, 1);
  const bob = Math.round(Math.sin(tick / 14));
  const ship = Math.round(width * 0.7);
  shape(kit, "#6b3f1c", [[ship - 15, eaves - 14 + bob], [ship + 17, eaves - 14 + bob], [ship + 11, eaves - 6 + bob], [ship - 10, eaves - 6 + bob]]);
  box("#3d220d", ship, eaves - 40 + bob, 1, 27);
  shape(kit, "#f2e6c8", [[ship + 2, eaves - 38 + bob], [ship + 15, eaves - 18 + bob], [ship + 2, eaves - 16 + bob]]);
  shape(kit, "#d9c79c", [[ship - 1, eaves - 36 + bob], [ship - 12, eaves - 17 + bob], [ship - 1, eaves - 16 + bob]]);

  // The roof slides past, with a hole to clear every time.
  const runner = Math.round(width * 0.36);
  box("#d6a878", 0, eaves, width, 8);
  box("#f3cf9f", 0, eaves, width, 2);
  for (let x = -loop(tick, 14); x < width; x += 14) box("#9c6c46", x, eaves + 2, 1, 6);
  for (let step = -4; step < width / roof + 2; step += 1) {
    const left = runner + 2 + palace.hole + step * roof;
    box("#123a86", left, eaves, 14, 8);
    box("#9c6c46", left - 1, eaves + 1, 1, 7);
  }
  for (const behind of [30, 48]) {
    // Each guard jumps the hole when it gets there, not when the prince does.
    const away = loop(palace.hole + behind + roof / 2, roof) - roof / 2;
    draw("guardRun", runner - behind, eaves - 12 - (Math.abs(away) < 11 ? arc(away + 11) * 11 : (tick >> 2) % 2));
  }
  draw(palace.leap ? "bound" : (tick >> 2) % 2 ? "dash1" : "dash2", runner, eaves - 12 - arc(palace.leap) * 14);

  // Down in the dungeon: cold brick, torches, a gate, spikes, and a potion.
  const top = eaves + 8;
  box("#0a0e18", 0, top, width, height - top);
  for (let y = top, row = 0; y < floor; y += 7, row += 1) {
    for (let x = row % 2 ? -8 : 0, col = 0; x < width; x += 16, col += 1) if (scatter(row * 31 + col) > 0.35) {
      box(scatter(row * 17 + col) > 0.7 ? "#222f46" : "#182236", x + 1, y + 1, 15, 6);
      box("#2d3d59", x + 1, y + 1, 15, 1);
    }
  }
  box("#5a718c", 0, top, width, 2);
  for (let x = Math.round((width % 58) / 2) + 10; x < width; x += 58) {
    const flick = (tick >> 2) % 3;
    box("#4a3114", x - 4, top + 11, 11, 12);
    box("#2a1c10", x - 7, top + 14, 17, 8);
    box("#a8541c", x, top + 21, 3, 5);
    box("#e4322b", x - 1, top + 15 - flick, 5, 6 + flick);
    box("#f08a24", x, top + 14 + flick, 3, 6 - flick);
    box("#fcd116", x + 1, top + 17, 1, 3);
  }
  box("#7d94ae", 0, floor, width, 2);
  box("#3a4b63", 0, floor + 2, width, 3);
  const lift = Math.round((Math.sin(tick / 40) + 1) * 9);
  for (let bar = 0; bar < 5; bar += 1) box("#93a5b8", 5 + bar * 4, floor - 26, 1, 26 - lift);
  box("#93a5b8", 4, floor - 1 - lift, 19, 1);
  box("#5a718c", 1, floor - 28, 25, 3);
  const thorn = Math.max(0, Math.round(Math.sin(tick / 22) * 9));
  for (let spike = 0; spike < 5; spike += 1) box("#d6dae0", width - 24 + spike * 4, floor - thorn, 1, thorn);
  const flask = Math.round(width / 2 - 38);
  box("#e4322b", flask, floor - 4, 5, 4);
  box("#d6dae0", flask + 1, floor - 7, 3, 3);
  box("#ff8f8a", flask + 1 + (tick >> 3) % 3, floor - 9 - (tick >> 2) % 5, 1, 1);

  // The fight: three hits and the guard goes down. He always gets up again.
  const lunge = palace.strike > 3 && palace.strike < 11;
  const center = Math.round(width / 2 + Math.sin(tick / 26) * 7);
  draw(lunge ? "duel2" : "duel1", center - 18 + (lunge ? 4 : 0), floor - 12);
  if (palace.down) {
    box("#b06cf0", center + 6, floor - 3, 15, 3);
    box("#f6b98a", center + 21, floor - 3, 3, 3);
  } else draw("guard", center + 3 + (lunge ? 3 : 0), floor - 12);
  if (lunge && !palace.down) for (const [dx, dy] of [[0, 0], [2, -2], [-2, 2], [2, 2], [-2, -2]]) box("#fcfcfc", center + 2 + dx, floor - 9 + dy, 1, 1);

  // Lives in triangles and the hour running out, on the bottom line as always.
  box("#05060f", 0, height - 12, width, 12);
  const life = (x: number, color: string) => { for (let row = 0; row < 5; row += 1) box(color, x + row / 2, height - 8 + row, 5 - row, 1); };
  for (let index = 0; index < 3; index += 1) life(4 + index * 7, "#e4322b");
  for (let index = 0; index < palace.life; index += 1) life(width - 10 - index * 7, "#3aa7ff");
  words("60 MINUTES LEFT", Math.round(width / 2 - 30), height - 8, "#fcfcfc");
  label(["PRINCE OF PERSIA 2"], width / 2, 5);
  label(["PRINCE OF PERSIA"], width / 2, top + 4);
}

const needs = ["HUNGER", "COMFORT", "HYGIENE", "BLADDER", "ENERGY", "FUN", "SOCIAL", "ROOM"];
/** Where the two of them wander, in floor tiles. */
const errands: Point[][] = [
  [[3.4, 4.2], [6.4, 4.4], [6.2, 8.8], [3, 8.6]],
  [[8.8, 5.2], [8.6, 9], [4.4, 9], [4.6, 5]],
];

/** The Sims: a house with the roof off, two people in it, and a green gem over the one you're helping. */
export function paintHouse(kit: Kit, { tick, house }: Stage, width: number, height: number) {
  const { box, draw, label, words } = kit;
  const panel = 30;
  const tile = Math.max(4, Math.floor(Math.min((width - 6) / 20, (height - panel - 22) / 13.4)));
  const middle = Math.round(width / 2);
  const crown = Math.round((height - panel - tile * 13) / 2 + tile * 3 + 3);
  const at = (x: number, y: number, z = 0): Point => [middle + (x - y) * tile, crown + ((x + y) * tile) / 2 - z * tile];
  const slab = (color: string, x: number, y: number, w: number, d: number, z = 0) => shape(kit, color, [at(x, y, z), at(x + w, y, z), at(x + w, y + d, z), at(x, y + d, z)]);
  /** A box standing on the floor: its top, then the two sides that face us. */
  const block = ([light, front, side]: readonly string[], x: number, y: number, w: number, d: number, h: number, z = 0) => {
    shape(kit, front, [at(x, y + d, z), at(x + w, y + d, z), at(x + w, y + d, z + h), at(x, y + d, z + h)]);
    shape(kit, side, [at(x + w, y, z), at(x + w, y + d, z), at(x + w, y + d, z + h), at(x + w, y, z + h)]);
    slab(light, x, y, w, d, z + h);
  };

  // Lawn, a path, a pool, and trees as far as the window goes.
  box("#3c9a3f", 0, 0, width, height);
  for (let index = 0; index < width / 3; index += 1) box(index % 2 ? "#2f8435" : "#57b454", scatter(index) * width, scatter(index + 90) * height, 3, 1);
  slab("#c9c2b0", 10, 6, 14, 1.6);
  slab("#e8e2d0", -9.3, 2.7, 6.6, 5.6);
  slab("#3aa7ff", -9, 3, 6, 5);
  for (let index = 0; index < 5; index += 1) {
    const [x, y] = at(-8 + index, 4 + (index * 1.7) % 3);
    box("#bfe6ff", x + Math.sin(tick / 12 + index) * 3, y, 5, 1);
  }
  const tree = (x: number, y: number) => {
    const [left, foot] = at(x, y);
    box("#6b3f1c", left - 1, foot - 8, 3, 8);
    for (const [dx, dy, size] of [[0, -20, 12], [-5, -15, 12], [5, -14, 11]]) box("#1f6d2b", left + dx - size / 2, foot + dy, size, 9);
    box("#46b04c", left - 5, foot - 19, 5, 3);
    box("#46b04c", left + 3, foot - 13, 5, 2);
  };
  for (const [x, y] of [[4, -6], [9, -8], [14, -5], [18, -1], [21, 3], [-6, 0], [-3, 11], [2, 15], [15, 13]]) tree(x, y);

  // Floors: wood, kitchen tiles, and a bedroom carpet.
  slab("#7a4a24", -0.2, -0.2, 10.4, 10.4, -0.2);
  for (let x = 0; x < 10; x += 1) for (let y = 0; y < 10; y += 1) {
    const even = (x + y) % 2;
    slab(y < 4 && x < 4 ? (even ? "#6f86c9" : "#7b92d4") : x > 6 && y < 5 ? (even ? "#eef1f4" : "#b9c4cf") : even ? "#c08a52" : "#b57f48", x, y, 1, 1);
  }
  // Two walls are left standing, as in the cutaway view.
  shape(kit, "#f0dfb4", [at(0, 0), at(10, 0), at(10, 0, 2.5), at(0, 0, 2.5)]);
  shape(kit, "#d9c48f", [at(0, 0), at(0, 10), at(0, 10, 2.5), at(0, 0, 2.5)]);
  for (const x of [1.2, 7.6]) shape(kit, "#8fd0ff", [at(x, 0, 0.9), at(x + 1.4, 0, 0.9), at(x + 1.4, 0, 2), at(x, 0, 2)]);
  for (const y of [5.4, 8]) shape(kit, "#6fb6ea", [at(0, y, 0.9), at(0, y + 1.3, 0.9), at(0, y + 1.3, 2), at(0, y, 2)]);
  shape(kit, "#fffdf6", [at(0, 0, 2.5), at(10, 0, 2.5), at(10, 0, 2.65), at(0, 0, 2.65)]);
  shape(kit, "#e6dcc0", [at(0, 0, 2.5), at(0, 10, 2.5), at(0, 10, 2.65), at(0, 0, 2.65)]);

  // Furniture, from the back of the room to the front.
  block(["#fffdf6", "#e4322b", "#a81d18"], 0.4, 0.5, 2, 3, 0.6);
  block(["#ffffff", "#dfe3ea", "#c3cad6"], 0.5, 0.6, 1.8, 0.8, 0.25, 0.6);
  block(["#a8541c", "#7a3d16", "#5a2a0c"], 4.4, 0.1, 2, 0.6, 1.9);
  for (let shelf = 0; shelf < 3; shelf += 1) for (let book = 0; book < 6; book += 1) {
    const [x, y] = at(4.6 + book * 0.3, 0.7, 0.75 + shelf * 0.55);
    box(["#fcd116", "#3aa7ff", "#e4322b", "#2fa84f"][(book + shelf) % 4], x, y, 1, Math.max(2, tile / 3));
  }
  block(["#f6f8fa", "#d6dae0", "#aab2bd"], 7.4, 0.1, 1, 0.9, 1.8);
  block(["#8a8f98", "#d6dae0", "#aab2bd"], 8.6, 0.1, 1.1, 0.9, 0.9);
  // Somebody left the stove on again.
  for (let flame = 0; flame < 3; flame += 1) {
    const [x, y] = at(8.8 + flame * 0.3, 0.6, 0.9);
    box(flame % 2 ? "#fcd116" : "#f08a24", x, y - 3 - ((tick >> 2) + flame) % 3, 2, 4);
  }
  block(["#d6a878", "#a87444", "#855a32"], 0.2, 5, 1, 2.2, 0.8);
  block(["#3a4b63", "#d6dae0", "#1b2a44"], 0.3, 5.6, 0.6, 0.9, 0.8, 0.8);
  block(["#4fbf5a", "#2fa84f", "#1f7d3a"], 0.3, 8.8, 0.7, 0.7, 0.9);
  block(["#ff7a6b", "#c93a30", "#96241c"], 4, 6.2, 2.6, 0.9, 0.5);
  block(["#ff7a6b", "#c93a30", "#96241c"], 4, 6, 2.6, 0.3, 1);
  const flicker = (tick >> 3) % 3;
  block(["#2b2f3d", "#1a1d28", "#0f1119"], 8.9, 6.6, 0.7, 1.8, 0.5);
  block(["#3b4054", ["#3aa7ff", "#7fd4ff", "#b06cf0"][flicker], "#0f1119"], 9, 6.8, 0.5, 1.4, 0.9, 0.5);

  // Two people, each on an errand. The first one is yours.
  errands.forEach((stops, who) => {
    const time = (tick / 70 + who * 1.5) % stops.length;
    const leg = Math.floor(time);
    const part = Math.min(1, (time - leg) * 1.5);
    const [from, to] = [stops[leg], stops[(leg + 1) % stops.length]];
    const [x, y] = at(from[0] + (to[0] - from[0]) * part, from[1] + (to[1] - from[1]) * part);
    const happy = house.cheer > 0;
    const hop = happy ? Math.round(Math.abs(Math.sin(house.cheer / 4)) * 4) : part < 1 ? (tick >> 2) % 2 : 0;
    box("#7a4f28", x - 3, y - 1, 7, 2);
    draw(happy ? "cheer" : "sim", x - 3, y - 13 - hop);
    if (who) box("#e4322b", x - 2, y - 9 - hop, 5, 4);
    else {
      const turn = Math.max(1, Math.round(Math.abs(Math.cos(tick / 14)) * 4));
      const gem = y - 27 - hop;
      shape(kit, "#5dff6a", [[x + 0.5, gem], [x + 0.5 + turn, gem + 5], [x + 0.5, gem + 10], [x + 0.5 - turn, gem + 5]]);
      box("#c9ffcc", x, gem + 2, 1, 5);
    }
    if (happy) {
      box("#fcfcfc", x + 6 - who * 20, y - 30, 11, 10);
      box("#fcfcfc", x + 7 - who * 12, y - 20, 2, 2);
      draw("heart", x + 9 - who * 20, y - 27);
    }
  });

  // The control panel with the eight needs everybody has to keep an eye on.
  const foot = height - panel;
  box("#1c2f78", 0, foot, width, panel);
  box("#6f8ff0", 0, foot, width, 1);
  const column = Math.min(48, Math.floor((width - 4) / 4));
  const left = Math.round((width - column * 4) / 2) + 2;
  needs.forEach((name, index) => {
    const x = left + (index % 4) * column;
    const y = foot + 4 + Math.floor(index / 4) * 13;
    const level = house.needs[index];
    words(name, x, y, "#dfe8ff");
    box("#0b1540", x, y + 7, column - 5, 3);
    box(level > 0.5 ? "#5dff6a" : level > 0.3 ? "#fcd116" : "#ff7a6b", x, y + 7, Math.round((column - 5) * level), 3);
  });
  label(["THE SIMS"], width / 2, 5);
}
