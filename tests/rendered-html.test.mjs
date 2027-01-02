import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { brotliDecompressSync } from "node:zlib";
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
  assert.doesNotMatch(html.replace(/<script[^>]*>.*?<\/script>/gs, "").replace(/<[^>]+>/g, " "), /trustjkbro/);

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
  // The one tag without an address holds facts for search engines. Browsers never run it.
  const tags = [...html.matchAll(/<script[^>]*>/g)].map(([tag]) => tag);
  assert.equal(tags.filter((tag) => tag.includes('type="application/ld+json"')).length, 1);
  for (const tag of tags) assert.match(tag, / src="\/_astro\/[^"]+\.js"| type="application\/ld\+json"/);
  assert.doesNotMatch(html, /<style| style=| on[a-z]+="/i);
});

test("the sitemap lists every page once, by its canonical address", async () => {
  const pages = [];
  for (const file of await readdir(new URL("../dist/client/", import.meta.url), { recursive: true })) {
    // The page for a wrong address is the one page nobody should find.
    if (file.endsWith(".html") && file !== "404.html") pages.push((await read(`../dist/client/${file}`)).match(/<link rel="canonical" href="([^"]+)"/)?.[1]);
  }
  const sitemap = await read("../dist/client/sitemap.xml");
  const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/g)];
  assert.deepEqual(listed.map(([, url]) => url).sort(), pages.sort());
  // A day of slack, because the build server and the Philippines are not always on the same date.
  for (const [, url, date] of listed) assert.ok(Date.parse(date) < Date.now() + 86_400_000, `${url} has a date in the future`);
  assert.match(await read("../dist/client/robots.txt"), /^Sitemap: https:\/\/whoisjk\.me\/sitemap\.xml$/m);
});

test("search engines hear about a change, and links have a picture", async () => {
  const { findKey, newest } = await import("../scripts/indexnow.mjs");
  const key = await findKey();
  assert.equal(await read(`../dist/client/${key}.txt`), key);
  const entry = (path, date) => `<loc>https://whoisjk.me/${path}</loc>\n<lastmod>${date}</lastmod>`;
  assert.deepEqual(newest(entry("", "2026-12-31") + entry("credits/", "2026-12-28")), ["https://whoisjk.me/"]);

  const [html, credits, lost] = await Promise.all(["index", "credits/index", "404"].map((name) => read(`../dist/client/${name}.html`)));
  const image = html.match(/<meta property="og:image" content="https:\/\/whoisjk\.me\/([^"]+)"/)[1];
  assert.ok(credits.includes(image));
  assert.ok((await readdir(new URL("../dist/client/", import.meta.url))).includes(image));
  for (const page of [html, credits]) assert.doesNotMatch(page, /noindex/);
  assert.match(lost, /<meta name="robots" content="noindex"/);
});

test("a scene shows two pictures at most", async () => {
  const html = await read("../dist/client/index.html");
  const pictures = (part) => part.match(/<picture/g)?.length ?? 0;
  // Pictures that take turns while the scene stands still: the held scenes, the two strips, the film, and the pinned windows.
  const scenes = [...html.matchAll(/<div class="(?:scene frames|film|cosmos|dream|sky)">(.*?)<\/div>/gs), ...html.matchAll(/<ol class="reel-track">(.*?)<\/ol>\s*<\/div>/gs)];
  assert.ok(scenes.length >= 14, `found ${scenes.length} scenes`);
  for (const [scene, inside] of scenes) assert.ok(pictures(inside) > 0 && pictures(inside) <= 2, `${pictures(inside)} pictures in ${scene.slice(0, 160)}`);
});

test("AI assistants get the same words as Markdown", async () => {
  const [html, page, credits, guide, headers] = await Promise.all(["../dist/client/index.html", "../dist/client/index.md", "../dist/client/credits/index.md", "../dist/client/llms.txt", "../public/_headers"].map(read));
  const { channels } = await evaluate("../src/lib/channels.ts", "channels");

  // Every channel is in both files, and every paragraph a visitor can read is in the copy.
  const letters = (text) => text.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, "").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\]\([^)]*\)/g, "").replace(/[^\p{L}\p{N}]/gu, "");
  const words = letters(page);
  for (const { id, name } of channels) assert.ok(guide.includes(`[${name}](https://whoisjk.me/#${id})`), `${name} is not in llms.txt`);
  const main = html.slice(html.indexOf("<main"), html.indexOf("<dialog")).replace(/<div class="press">.*?<\/div>/s, "").replace(/<(ul|div|p)[^>]* aria-hidden="true">.*?<\/\1>/gs, "");
  const paragraphs = [...main.matchAll(/<p(?: [^>]*)?>(.*?)<\/p>/gs)].map(([, text]) => letters(text)).filter(Boolean);
  assert.ok(paragraphs.length > 200);
  for (const text of paragraphs) assert.ok(words.includes(text), `the Markdown copy misses: ${text}`);

  const secret = await privateWords();
  for (const text of [page, credits, guide]) {
    assert.doesNotMatch(text, /<\/?[a-z]+[ >]|&#?\w+;|undefined|\[object/, "markup is left in a Markdown file");
    assert.doesNotMatch(text, /[\u2013\u2014]|mailto:|\bJK\b/);
    assert.doesNotMatch(text.replace(/\]\([^)]*\)/g, ""), /trustjkbro/);
    assert.doesNotMatch(text, /(?<!\/)\b[\w.%+-]+@[\w.-]+\.[A-Z]{2,}\b/i);
    // The credits quote the titles of files on Wikimedia Commons, and those may hold any year.
    if (text !== credits) assert.ok(!secret.some((word) => text.toLowerCase().includes(word)), "a Markdown file has a word from private-words.txt");
  }
  assert.match(page, /^updated: \d{4}-\d{2}-\d{2}$/m);

  // Each page says where its copy is, and each copy says which page is the real one.
  for (const [file, path] of [["index.html", "/index.md"], ["credits/index.html", "/credits/index.md"]]) {
    assert.ok((await read(`../dist/client/${file}`)).includes(`<link rel="alternate" type="text/markdown" href="${path}"`));
    assert.ok(headers.includes(`<${path}>; rel="alternate"; type="text/markdown"`));
    assert.ok(headers.includes(`Link: <https://whoisjk.me${path.replace("index.md", "")}>; rel="canonical"`));
  }

  // What search engines are told is on the page as well.
  const [website, { mainEntity, dateModified }] = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])["@graph"];
  assert.equal(website.name, "Juan Karlo de Guzman");
  assert.ok(page.includes(`updated: ${dateModified}`));
  assert.equal(mainEntity.name, "Juan Karlo de Guzman");
  assert.deepEqual(Object.keys(mainEntity).sort(), ["@type", "alternateName", "homeLocation", "name", "sameAs", "url"]);
  for (const url of mainEntity.sameAs) assert.ok(html.includes(`href="${url}"`));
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

test("one button leads to the bottom of the page and back to the top", async () => {
  const html = await read("../dist/client/index.html");
  // Without JavaScript the page opens at the top, so the button starts out pointing down.
  const [button] = html.match(/<button[^>]*data-far[\s>][\s\S]*?<\/button>/);
  assert.match(button, /aria-label="Go to the bottom of the page"/);
  assert.match(button, />Bottom</);
  // The script turns the button over at the first picture and at the last credit, and does nothing without both.
  assert.match(html, /<section[^>]*id="top"[^>]*>\s*<canvas/);
  assert.match(html, /<footer[\s\S]*<dl class="roll"/);
});

test("the remote never hides the link a keyboard visitor is on", async () => {
  const css = await read("../app/globals.css");
  assert.match(css, /main :is\(a, button\), \.colophon a \{ scroll-margin-bottom: 6rem; \}/);
  for (const name of ["globals", "me", "shows", "films", "motion"]) assert.doesNotMatch(await read(`../app/${name}.css`), /scroll-padding[\w-]*:/, `${name}.css would shift the scroll animations`);
});

test("security headers and motion rules stay in step", async () => {
  const policy = /default-src 'none'; script-src 'self'[^"\n]*upgrade-insecure-requests/;
  const [middleware, staticHeaders] = await Promise.all(["../src/middleware.ts", "../public/_headers"].map(read));
  const [expected] = middleware.match(policy);
  assert.equal(staticHeaders.match(policy)[0], expected);
  // One outside address: Cloudflare adds its visit counter to the page by itself. It reports to /cdn-cgi/rum on this site, which 'self' covers.
  assert.deepEqual(expected.match(/https?:[^ ;]+/g), ["https://static.cloudflareinsights.com"]);
  assert.match(expected, /connect-src 'self';/);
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

  // The pause button stops everything, and the list of exceptions is spelled out.
  assert.match(await read("../app/motion.css"), /\.still main :not\([^{]+\{[^}]*animation: none !important/);
  // One file decides whether anything may move, so no script can forget one of the three reasons to stop.
  for (const name of ["air", "camera", "remote", "stage"]) {
    const script = await read(`../src/scripts/${name}.ts`);
    assert.match(script, /from "\.\/motion"/, `${name}.ts moves without asking`);
    assert.ok(!/prefers-reduced-motion|contains\("(still|light)"\)|"\.(still|light)/.test(script), `${name}.ts has its own idea of when to stop`);
  }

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

test("the build keeps the black hole in the middle", async () => {
  const folder = new URL("../dist/client/_astro/", import.meta.url);
  const built = (await Promise.all((await readdir(folder)).filter((name) => name.endsWith(".css")).map((name) => readFile(new URL(name, folder), "utf8")))).join("");
  // The minifier drops translate from an element whose own rules also set transform.
  assert.match(built, /\.gargantua\{[^}]*translate:-50% -50%/);
});

test("the first screen waits for its own styles only", async () => {
  const html = await read("../dist/client/index.html");
  const head = html.slice(0, html.indexOf("</head>"));
  const sheets = [...head.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(([, href]) => href);
  assert.equal(sheets.length, 1, "one stylesheet in the head");
  assert.ok((await read(`../dist/client${sheets[0]}`)).length < 25_000, "the first screen's styles have grown");
  const rest = html.search(/<link rel="stylesheet"[^>]*channels/);
  assert.ok(rest > html.indexOf('<section id="top"') && rest < html.indexOf('<section id="about"'), "the channels' styles belong right after the first channel");
  // Nothing on the first screen may lean on the second file.
  for (const name of ["me", "shows", "films"]) assert.doesNotMatch(await read(`../app/${name}.css`), /#top|\.consoles|\.cartridge|\.title-screen/);
});

/** The letters a WOFF2 file can draw. Its tables sit in one Brotli stream, in the order of the directory at the front. */
async function letters(name) {
  const file = await readFile(new URL(`../app/fonts/${name}.woff2`, import.meta.url));
  let at = 48;
  const number = () => { let value = 0; for (;;) { const byte = file[at++]; value = value * 128 + (byte & 127); if (byte < 128) return value; } };
  let [offset, cmap] = [0, 0];
  for (let left = file.readUInt16BE(12); left > 0; left -= 1) {
    const flags = file[at++];
    const tag = flags & 63;
    if (tag === 63) at += 4;
    const plain = number();
    // glyf and loca arrive transformed unless they say 3. Every other table arrives as it is, unless it says otherwise.
    const changed = tag === 10 || tag === 11 ? flags >> 6 !== 3 : flags >> 6 !== 0;
    if (tag === 0) cmap = offset;
    offset += changed ? number() : plain;
  }
  const data = brotliDecompressSync(file.subarray(at, at + file.readUInt32BE(20)));
  const found = new Set();
  for (let index = 0; index < data.readUInt16BE(cmap + 2); index += 1) {
    const table = cmap + data.readUInt32BE(cmap + 4 + index * 8 + 4);
    const format = data.readUInt16BE(table);
    if (format === 12) for (let group = 0; group < data.readUInt32BE(table + 12); group += 1) {
      const row = table + 16 + group * 12;
      for (let code = data.readUInt32BE(row); code <= data.readUInt32BE(row + 4); code += 1) found.add(code);
    }
    if (format !== 4) continue;
    const segments = data.readUInt16BE(table + 6);
    for (let step = 0; step < segments; step += 2) {
      const last = data.readUInt16BE(table + 14 + step);
      const first = data.readUInt16BE(table + 16 + segments + step);
      const delta = data.readUInt16BE(table + 16 + segments * 2 + step);
      const place = table + 16 + segments * 3 + step;
      const range = data.readUInt16BE(place);
      for (let code = first; code <= last && code !== 0xffff; code += 1) {
        const glyph = range ? data.readUInt16BE(place + range + (code - first) * 2) : code;
        if (glyph && (glyph + delta) & 0xffff) found.add(code);
      }
    }
  }
  return found;
}

test("every cut typeface has the letters it sets", async () => {
  const [html, credits, missing] = await Promise.all(["index", "credits/index", "404"].map((name) => read(`../dist/client/${name}.html`)));
  const text = (part) => part.replace(/<[^>]+>/g, " ").replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#39;", "'").replaceAll("&nbsp;", " ");
  const titled = (id) => text(html.match(new RegExp(`<h[1-3][^>]* id="${id}-title"[^>]*>(.*?)</h[1-3]>`, "s"))[1]);
  const all = (page, pattern) => [...page.matchAll(pattern)].map(([, part]) => text(part)).join(" ");
  const signs = [titled("about"), titled("find-me"), titled("colophon"), all(html, /<ul class="signs">(.*?)<\/ul>/gs), all(credits, /<h1>(.*?)<\/h1>/gs), all(missing, /<h1>(.*?)<\/h1>/gs)];
  const jobs = {
    cubao: signs.join(" ").toUpperCase(),
    // Greek, Hebrew, the phonetic letters, and the program on 25 have faces of their own.
    recursive: all(html.replace(/<pre.*?<\/pre>/gs, ""), /<body[^>]*>(.*)<\/body>/gs).replace(/<\/?[a-z][^>]*>/g, "").replace(/[\u0250-\u05ff\u1f00-\u1fff\u00a0]/g, ""),
    young: titled("habits"),
    franklin: titled("shows"),
    rokkitt: titled("films"),
    raleway: titled("newsroom").toUpperCase(),
    luckiest: titled("all-that").toUpperCase(),
    orbitron: titled("pirates").toUpperCase().replace("OF", "of"),
    michroma: titled("antitrust"),
    yellowtail: titled("tschick"),
    alfa: titled("stand-by-me").toUpperCase(),
    montserrat: titled("crater").toUpperCase(),
    "rock-salt": titled("goldfinch"),
    archivo: titled("inception").toUpperCase(),
    marcellus: titled("peter-pan"),
    cormorant: titled("angels") + all(html, /<li class="(?:earth|air|fire|water)">.*?<b>(.*?)<\/b>/gs),
    cinzel: all(html, /<[^>]* class="(?:sola|gloria)"[^>]*>(.*?)<\//gs) + "TULIP",
    andika: titled("teaching"),
    plex: titled("computers"),
    hanken: titled("dots") + "Touch",
  };
  assert.ok(Object.values(signs).every((words) => words.trim()));
  for (const [name, words] of Object.entries(jobs)) {
    const has = await letters(name);
    assert.ok(words.trim(), `${name} sets nothing`);
    assert.deepEqual([...new Set(words)].filter((letter) => letter.trim() && !has.has(letter.codePointAt(0))), [], `${name}.woff2 misses letters. Change its row in scripts/fetch-fonts.py and run it.`);
  }
  // On the TV, a show without a logo wears its own lettering. The set's own face only has the letters of the channel title.
  const shows = await read("../app/shows.css");
  for (const [, id] of html.matchAll(/data-screen="([^"]+)"(?:(?!data-screen).)*?<b class="bug"/gs)) assert.match(shows, new RegExp(`\\[data-screen="${id}"\\] \\.bug \\{ font-family`), `${id} has no lettering of its own on the TV`);
});

test("a motion name means one move on the whole page", async () => {
  const css = (await Promise.all(["globals", "me", "shows", "films", "motion"].map((name) => read(`../app/${name}.css`)))).join("\n");
  // The page loads all five files, and with two moves under one name the later one wins without a warning.
  const moves = [...css.matchAll(/@keyframes ([\w-]+) \{((?:[^{}]|\{[^{}]*\})*)\}/g)].map(([, name, steps]) => [name, steps.replace(/\s+/g, " ").trim()]);
  const names = moves.map(([name]) => name);
  assert.deepEqual(names.filter((name, index) => names.indexOf(name) !== index), [], "a name is used twice");
  const twins = moves.filter(([, steps], index) => moves.findIndex(([, other]) => other === steps) !== index).map(([name]) => name);
  assert.deepEqual(twins, [], "the same move exists under another name");

  const rules = css.replace(/@keyframes [\w-]+ \{(?:[^{}]|\{[^{}]*\})*\}/g, "").replace(/\/\*.*?\*\//gs, "");
  const known = new Set([...names, "none", "both", "forwards", "reverse", "infinite", "linear", "steps", "var", "calc", "ease-in", "ease-out", "ease-in-out", "cubic-bezier", "important"]);
  for (const [, value] of rules.matchAll(/animation(?:-name)?: ([^;}]+)/g)) {
    for (const [word] of value.replace(/--[\w-]+/g, "").matchAll(/(?<![\w.-])[a-z][\w-]*/g)) assert.ok(known.has(word), `no such move: ${word}`);
  }
  for (const name of names) assert.match(rules, new RegExp(`animation(-name)?:[^;}]*(?<![\\w-])${name}(?![\\w-])`), `nothing uses ${name}`);
  const declared = new Set([...rules.matchAll(/view-timeline: (--[\w-]+)/g)].map(([, name]) => name));
  for (const [, value] of rules.matchAll(/animation-timeline: ([^;})]+)[;}]/g)) {
    for (const [name] of value.matchAll(/--[\w-]+/g)) assert.ok(declared.has(name), `no such timeline: ${name}`);
  }
  // A transition takes its time from the shared list, so the whole page answers at the same speed.
  for (const [, value] of rules.matchAll(/transition: ([^;}]+)/g)) assert.doesNotMatch(value, /(?<![\w-])[\d.]+m?s\b/, `its own timing: ${value}`);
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
