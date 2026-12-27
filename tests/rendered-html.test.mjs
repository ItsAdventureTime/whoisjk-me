import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { stripTypeScriptTypes } from "node:module";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const privateWords = async () => (await read("../private-words.txt").catch(() => "")).split("\n").map((word) => word.trim().toLowerCase()).filter(Boolean);
const plain = async (path) => stripTypeScriptTypes(await read(path)).replace(/^export /gm, "");
const evaluate = async (path, names) => runInNewContext(`${await plain(path)}\n({ ${names} });`);

test("one button drives the six Family Computer games, and the level plays itself", async () => {
  const { air, arc, block, cols, createStage, press, rows, step } = await evaluate("../src/lib/stage.ts", "air, arc, block, cols, createStage, press, rows, step");

  const stage = createStage();
  press(stage);
  for (const action of ["shot", "power", "jump", "leap", "kick"]) assert.ok(stage[action] > 0, `${action} answers the button`);
  assert.ok(stage.shell, "the tank fires");
  assert.equal(stage.score, 10);
  assert.equal(arc(0), 0);
  assert.ok(arc(air / 2) > 0.99);

  // Holding the button down cannot restart a jump that is under way.
  step(stage);
  const { jump } = stage;
  press(stage);
  assert.equal(stage.jump, jump);

  const idle = createStage();
  let hits = 0;
  let jumps = 0;
  for (let tick = 0; tick < 6000; tick += 1) {
    const before = idle.jump;
    step(idle);
    if (idle.jump > before) jumps += 1;
    if (idle.lit.wait === 10) {
      hits += 1;
      assert.ok(block(idle.lit.row, idle.lit.col), "the tank only lights up real blocks");
    }
    assert.ok(idle.tank.x >= 0 && idle.tank.x <= cols);
    if (idle.block === 0) assert.ok(arc(idle.jump) > 0.9, "the runner is in the air at every block");
    if (idle.ring === 0) assert.ok(arc(idle.leap) > 0.9, "the rider is in the air at every ring");
  }
  assert.ok(jumps > 50);
  assert.ok(hits > 50, "the tank keeps hitting the welcome sign");
  assert.equal(rows, 7);
});

test("every sprite is a full rectangle of known colors", async () => {
  const { sprites, palette } = await evaluate("../src/lib/sprites.ts", "sprites, palette");
  for (const [name, rows] of Object.entries(sprites)) {
    assert.equal(new Set(rows.map((row) => row.length)).size, 1, `${name} has uneven rows`);
    for (const mark of rows.join("").replaceAll(".", "")) assert.ok(palette[mark], `${name} uses unknown color ${mark}`);
  }
});

test("builds the personal site as a complete static document", async () => {
  const html = await read("../dist/client/index.html");
  const { channels } = await evaluate("../src/lib/channels.ts", "channels");
  assert.match(html, /<html lang="en-US">/);
  assert.match(html, /<title>Juan Karlo de Guzman \| /);
  assert.doesNotMatch(html, /\bJK\b/, "the name is Juan Karlo");
  assert.match(html, /<h1[^>]*>Hi, I'm <span>Juan Karlo de Guzman<\/span><\/h1>/);
  assert.equal(html.match(/<h1/g).length, 1);
  assert.match(html, /Skip to content/);

  // Every channel exists once, in order, with a heading, and the guide lists it.
  assert.equal(channels.length, 38);
  assert.deepEqual([...html.matchAll(/<section id="([^"]+)"/g)].map(([, id]) => id), Array.from(channels, ({ id }) => id));
  const guide = html.slice(html.indexOf("<dialog"));
  for (const { id } of channels) {
    assert.ok(html.includes(`id="${id}-title"`), `${id} has no heading`);
    assert.ok(guide.includes(`href="#${id}"`), `${id} is not in the guide`);
  }
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(html.includes(`id="${id}"`), `missing #${id}`);

  const first = html.slice(html.indexOf('<section id="top"'), html.indexOf('<section id="about"'));
  for (const game of ["Battle City", "Pac-Man", "Galaga", "Super Mario", "Circus Charlie", "Karateka", "Family Computer", "Prince of Persia 1 and 2", "The Sims"]) assert.ok(first.includes(game), `first screen misses ${game}`);
  for (const fact of ["Philippines", "November 21", "Scorpio", "Dragon", "Raised Roman Catholic", "2016", "2020", "2022", "Reformed", "Calvinist", "Synod of Dort", "Psalm 27:10", "Knight of the Altar", "Oceans",
    "Perseverance of the saints", "since 2019", "Windows 95", "Nothing Phone (3)", "CMF Buds Pro 2", "Fedora Kinoite", "Podman",
    "CliftonStrengths", "Maximizer", "Connectedness", "Input", "Belief", "Individualization"]) {
    assert.ok(html.includes(fact), `missing: ${fact}`);
  }
  // Every Bible quotation links to its passage, and the publisher's notice is on the page.
  assert.ok([...html.matchAll(/href="https:\/\/www\.esv\.org\/[^"]+"/g)].length >= 12);
  assert.ok(html.includes("Scripture quotations are from the ESV® Bible"));

  for (const url of ["https://www.facebook.com/trustjkbro", "https://www.instagram.com/trustjkbro/", "https://x.com/trustjkbro", "https://t.me/trustjkbro", "https://www.threads.com/@trustjkbro"]) {
    assert.ok(html.includes(`href="${url}"`), `missing: ${url}`);
  }

  // The networks are named. The handle is only in the addresses.
  assert.doesNotMatch(html.replace(/<[^>]+>/g, " "), /trustjkbro/);

  // Naming a title is enough: no trailers, no players, nothing from a video site.
  assert.doesNotMatch(html, /<iframe|<video|youtube\.com|youtu\.be|ytimg/i);

  // The faith timeline runs in order, and every year on it leads to its own scene.
  const years = [...html.slice(html.indexOf('class="years"')).matchAll(/href="#(faith-[^"]+)"/g)].slice(0, 4).map(([, id]) => id);
  assert.deepEqual(years, ["faith-childhood", "faith-2016", "faith-2020", "faith-2022"]);
  assert.ok(years.every((id, index) => index === 0 || html.indexOf(`id="${id}"`) > html.indexOf(`id="${years[index - 1]}"`)));

  // Faith has its own section. The rest of the page is about the person.
  const visible = (part) => part.replace(/<[^>]+>/g, " ");
  const rest = visible(html.slice(html.indexOf('<section id="top"'), html.indexOf('<section id="faith"')) + html.slice(html.indexOf('<section id="shows"'), html.indexOf("<footer")));
  assert.doesNotMatch(rest, /\b(God|Jesus|Christ|Bible|Scripture|Psalm|Acts \d|gospel|sermon|theology|Catholic|Calvinist|faith)\b/i, "faith is mentioned outside its section");

  // Privacy and voice.
  // The words themselves are private too, so they sit in an ignored file on Juan Karlo's machine, one per line.
  const secret = await privateWords();
  const written = html.replace(/<[^>]+>/g, " ").toLowerCase();
  assert.ok(!secret.some((word) => written.includes(word)), "the page has a word from private-words.txt");
  assert.doesNotMatch(html, /\b[\w.%+-]+@[\w.-]+\.[A-Z]{2,}\b/i);
  assert.doesNotMatch(html, /mailto:|iamjk/i);
  assert.doesNotMatch(html, /[\u2013\u2014]/, "public copy uses no en or em dashes");

  // The code license is the plain MIT text, so GitHub can recognize it, and the rest is spelled out beside it.
  assert.match(await read("../LICENSE"), /^MIT License\n\nCopyright \(c\) 2026 Juan Karlo de Guzman\n/);
  assert.ok((await read("../LICENSE-CONTENT.md")).includes("All rights reserved"));

  // Every photo and logo on the page has a credit, and the notice points there.
  const credits = await read("../dist/client/credits/index.html");
  assert.match(html, /© 2026 Juan Karlo de Guzman[^]*href="\/credits\/"/);
  for (const folder of ["photos", "logos"]) {
    const listed = JSON.parse(await read(`../src/${folder}/credits.json`));
    const files = (await readdir(new URL(`../src/${folder}/`, import.meta.url))).filter((name) => name !== "credits.json" && !name.startsWith(".")).map((name) => name.replace(/\.\w+$/, ""));
    assert.deepEqual(Object.keys(listed).sort(), files.sort(), `${folder} and credits.json differ`);
    for (const { source, license } of Object.values(listed)) assert.ok(license && credits.includes(source.replaceAll("&", "&amp;")), `no credit for ${source}`);
  }
  for (const [tag] of html.matchAll(/<img[^>]*>/g)) assert.match(tag, /width="\d+"[^>]*height="\d+"[^>]*/, `no size: ${tag}`);
  for (const [tag] of html.matchAll(/<img[^>]*>/g)) assert.match(tag, / alt(=|\s|>)/, `no alt: ${tag}`);

  // A far jump lifts content-visibility for a moment. The heights must not go with it, or the page shrinks and the visitor lands on the credits.
  const styles = await read("../app/globals.css");
  const heights = [...styles.matchAll(/^(.*)\{[^{}]*contain-intrinsic-[^{}]*\}/gm)].map(([, selector]) => selector);
  assert.ok(heights.length >= 4);
  for (const selector of heights) assert.ok(!selector.includes(".measured"), `forgets its height during a jump: ${selector}`);

  // The Content Security Policy blocks inline scripts, handlers, and styles.
  for (const [tag] of html.matchAll(/<script[^>]*>/g)) assert.match(tag, / src="\/_astro\/[^"]+\.js"/);
  assert.doesNotMatch(html, /<style| style=| on[a-z]+="/i);
});

test("the sitemap lists every page once, by its canonical address", async () => {
  const pages = [];
  for (const file of await readdir(new URL("../dist/client/", import.meta.url), { recursive: true })) {
    if (file.endsWith(".html")) pages.push((await read(`../dist/client/${file}`)).match(/<link rel="canonical" href="([^"]+)"/)?.[1]);
  }
  const sitemap = await read("../dist/client/sitemap.xml");
  const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/g)];
  assert.deepEqual(listed.map(([, url]) => url).sort(), pages.sort());
  // A day of slack, because the build server and the Philippines are not always on the same date.
  for (const [, url, date] of listed) assert.ok(Date.parse(date) < Date.now() + 86_400_000, `${url} has a date in the future`);
  assert.match(await read("../dist/client/robots.txt"), /^Sitemap: https:\/\/whoisjk\.me\/sitemap\.xml$/m);
});

test("has no contact form, endpoint, or mail binding", async () => {
  const html = await read("../dist/client/index.html");
  assert.doesNotMatch(html, /<form|<input|<textarea|turnstile/i);
  await assert.rejects(access(new URL("../src/pages/api", import.meta.url)));
  const wrangler = JSON.parse(await read("../wrangler.jsonc"));
  assert.equal(wrangler.keep_vars, true);
  assert.equal(wrangler.send_email, undefined);
  assert.equal(wrangler.ratelimits, undefined);
});

test("security headers and motion rules stay in step", async () => {
  const policy = /default-src 'none'; script-src 'self';[^"\n]*upgrade-insecure-requests/;
  const [middleware, staticHeaders] = await Promise.all(["../src/middleware.ts", "../public/_headers"].map(read));
  const [expected] = middleware.match(policy);
  assert.equal(staticHeaders.match(policy)[0], expected);
  // The page never asks another server for anything.
  assert.doesNotMatch(expected, /https?:/);
  assert.doesNotMatch(expected, /unsafe/);
  assert.match(middleware, /Strict-Transport-Security/);
  assert.match(staticHeaders, /X-Frame-Options: DENY/);

  for (const name of ["globals", "me", "shows", "films", "motion"]) {
    const css = await read(`../app/${name}.css`);
    assert.doesNotMatch(css, /url\(["']?https?:/i, `${name}.css loads something remote`);
    // Loops and scroll motion only run for people who have not asked for less.
    const [still] = css.split("@media (prefers-reduced-motion: no-preference)");
    if (name !== "globals") assert.doesNotMatch(still, /animation:/, `${name}.css animates outside the motion query`);
  }

  // The pause button stops the pictures too, not only the loops.
  assert.match(await read("../app/motion.css"), /\.still :is\(\.scene, \.ground, \.photo img\)/);
  for (const name of ["air", "camera"]) assert.match(await read(`../src/scripts/${name}.ts`), /\.light/, `${name}.ts keeps running on a device that can't keep up`);
  for (const name of ["air", "camera", "remote"]) assert.match(await read(`../src/scripts/${name}.ts`), /prefers-reduced-motion: reduce/, `${name}.ts ignores reduced motion`);

  // The Kindle turns its pages by the clock. Tied to the scroll, one flick skipped five of them.
  const me = await read("../app/me.css");
  assert.match(me, /\.pages p \{[^}]*animation: turn [\d.]+s/);
  assert.doesNotMatch(me, /\.pages p[^{]*\{[^}]*animation-timeline/);

  // A minifier that folds the timeline into the shorthand silently kills every scroll animation.
  const assets = await readdir(new URL("../dist/client/_astro/", import.meta.url));
  const built = (await Promise.all(assets.filter((name) => name.endsWith(".css")).map((name) => read(`../dist/client/_astro/${name}`)))).join("");
  assert.ok(built.match(/animation-timeline:/g).length > 20);
  assert.doesNotMatch(built, /url\("?data:/);
  assert.doesNotMatch(built, /animation:[^;}]* (?:view\(|--)/);
});

test("no file in this public repository has a private word", async () => {
  const secret = await privateWords();
  const files = (await readdir(new URL("../", import.meta.url), { withFileTypes: true })).filter((entry) => entry.isFile()).map(({ name }) => name);
  for (const folder of [".github", "app", "docs", "public", "scripts", "src", "tests"]) {
    for (const name of await readdir(new URL(`../${folder}/`, import.meta.url), { recursive: true })) files.push(`${folder}/${name}`);
  }
  for (const file of files) {
    // The logo credits quote the titles of files on Wikimedia Commons, and those may hold any year.
    if (file === "private-words.txt" || file === "src/logos/credits.json" || !/\.(md|astro|ts|mjs|css|json|jsonc|html|txt|xml|py|yaml|yml)$/.test(file) || file.includes("lock")) continue;
    const text = (await read(`../${file}`)).toLowerCase();
    assert.ok(!secret.some((word) => text.includes(word)), `${file} has a word from private-words.txt`);
  }
});
