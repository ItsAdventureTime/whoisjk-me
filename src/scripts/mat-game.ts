import { COLS, ROWS, createGame, fire, move, tick, type Direction, type Game } from "../lib/mat-game";

const TICK_MS = 120;
// A board square is three woven cells wide, so every shape sits on the page's own grid.
const SQUARE = 3;
const TANK = [".#.", "###", "#.#"];
const MOTH = ["#...#", "##.##", ".###.", ".#.#."];
const keys: Record<string, Direction> = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };

export function setUpGame(root: HTMLElement): void {
  const canvas = root.querySelector<HTMLCanvasElement>("canvas");
  const toggle = root.querySelector<HTMLButtonElement>("[data-game-toggle]");
  const score = root.querySelector<HTMLElement>("[data-game-score]");
  const message = root.querySelector<HTMLElement>("[data-game-message]");
  const context = canvas?.getContext("2d");
  if (!canvas || !context || !toggle || !score || !message) return;

  const styles = getComputedStyle(document.documentElement);
  const dye = Object.fromEntries(["straw", "green", "magenta", "rose", "marigold"].map((name) => [name, styles.getPropertyValue(`--${name}`).trim()]));
  let game: Game = createGame();
  let held: Direction | undefined;
  let timer = 0;

  const fill = (x: number, y: number, width: number, height: number, color: string) => {
    const cell = canvas.width / (COLS * SQUARE);
    context.fillStyle = color;
    context.fillRect(x * cell, y * cell, width * cell, height * cell);
  };
  const square = (x: number, y: number, color: string) => fill(x * SQUARE, y * SQUARE, SQUARE, SQUARE, color);
  const middle = (x: number, y: number, color: string) => fill(x * SQUARE + 1, y * SQUARE + 1, 1, 1, color);
  const shape = (rows: string[], x: number, y: number, color: string, facing: Direction = "up") => {
    for (let row = 0; row < SQUARE; row += 1) {
      for (let col = 0; col < SQUARE; col += 1) {
        const mark = { up: rows[row][col], down: rows[2 - row][col], left: rows[col][row], right: rows[2 - col][row] }[facing];
        if (mark === "#") fill(x * SQUARE + col, y * SQUARE + row, 1, 1, color);
      }
    }
  };

  // A moth's wings reach one cell past its square. It never shares the tulip's rose or its outline:
  // that flower belongs to the faith story, and nobody should be shooting at it.
  const drawMoth = (x: number, y: number) => MOTH.forEach((line, row) => [...line].forEach((mark, col) => {
    if (mark === "#") fill(x * SQUARE - 1 + col, y * SQUARE - 1 + row, 1, 1, dye.marigold);
  }));

  const draw = () => {
    fill(0, 0, COLS * SQUARE, ROWS * SQUARE, dye.green);
    game.grid.forEach((line, y) => line.forEach((mark, x) => {
      if (mark === "#") square(x, y, dye.rose);
      if (mark === "b") square(x, y, dye.straw);
      if (mark === ".") middle(x, y, dye.straw);
    }));
    for (const moth of game.moths) if (moth.away === 0) drawMoth(moth.x, moth.y);
    if (game.shot) middle(game.shot.x, game.shot.y, "#fff");
    const { x, y, facing } = game.player;
    // After a hit the tank sits on a steady magenta square. Nothing flashes.
    if (game.safe > 0) square(x, y, dye.magenta);
    shape(TANK, x, y, "#fff", facing);
    // Alternate cells show the strip edges down or across, as in a plain weave.
    for (let row = 0; row < ROWS * SQUARE; row += 1) {
      for (let col = 0; col < COLS * SQUARE; col += 1) {
        const edge = "rgb(4 18 13 / 0.24)";
        if ((row + col) % 2) {
          fill(col, row, 1, 0.09, edge);
          fill(col, row + 0.91, 1, 0.09, edge);
        } else {
          fill(col, row, 0.09, 1, edge);
          fill(col + 0.91, row, 0.09, 1, edge);
        }
      }
    }
  };

  const say = (text: string) => { message.textContent = text; };
  const report = () => { score.textContent = `${game.seeds} seeds left, ${game.lives} ${game.lives === 1 ? "life" : "lives"}`; };
  const stop = () => { window.clearInterval(timer); timer = 0; held = undefined; };

  const step = () => {
    const { lives } = game;
    if (held) move(game, held);
    tick(game);
    if (game.lives < lives && game.lives > 0) say("A moth got you. Keep going.");
    if (game.status === "won" || game.status === "lost") {
      stop();
      say(game.status === "won" ? "You cleared the mat." : "The moths won this one.");
      toggle.textContent = "Play again";
    }
    report();
    draw();
  };

  const pause = (text = "Paused.") => {
    if (game.status !== "playing") return;
    game.status = "paused";
    stop();
    toggle.textContent = "Resume";
    say(text);
  };
  const play = () => {
    if (game.status === "won" || game.status === "lost") game = createGame();
    game.status = "playing";
    toggle.textContent = "Pause";
    say("Playing.");
    report();
    canvas.focus({ preventScroll: true });
    stop();
    timer = window.setInterval(step, TICK_MS);
  };

  toggle.addEventListener("click", () => (game.status === "playing" ? pause() : play()));
  canvas.addEventListener("keydown", (event) => {
    if (game.status !== "playing") return;
    const direction = keys[event.key];
    if (direction) {
      event.preventDefault();
      if (!event.repeat) move(game, direction);
      held = direction;
    } else if (event.key === " ") {
      event.preventDefault();
      fire(game);
    } else if (event.key === "Escape") pause();
  });
  canvas.addEventListener("keyup", (event) => { if (keys[event.key] === held) held = undefined; });
  canvas.addEventListener("blur", () => { held = undefined; });

  root.querySelectorAll<HTMLButtonElement>("[data-game-move]").forEach((button) => {
    const direction = button.dataset.gameMove as Direction;
    button.addEventListener("pointerdown", () => { move(game, direction); held = direction; draw(); });
    for (const name of ["pointerup", "pointerleave", "pointercancel"]) button.addEventListener(name, () => { held = undefined; });
    // detail is 0 when a keyboard or a screen reader pressed the button.
    button.addEventListener("click", (event) => { if (event.detail === 0) { move(game, direction); draw(); } });
  });
  root.querySelector("[data-game-fire]")?.addEventListener("click", () => fire(game));

  document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
  new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) pause("Paused while you were away."); }).observe(canvas);

  const resize = () => {
    const cell = Math.max(1, Math.round((canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2)) / (COLS * SQUARE)));
    canvas.width = cell * COLS * SQUARE;
    canvas.height = cell * ROWS * SQUARE;
    draw();
  };
  new ResizeObserver(resize).observe(canvas);
  report();
}
