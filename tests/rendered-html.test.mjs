import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { stripTypeScriptTypes } from "node:module";

test("Turnstile secret alias preserves precedence and missing-secret errors", async () => {
  const source = await readFile(new URL("../src/pages/api/contact.ts", import.meta.url), "utf8");
  const outputText = stripTypeScriptTypes(source)
    .replace(/^import .*;$/gm, "")
    .replace(/export const /g, "const ");
  const resolve = (env, processEnv, name = "TURNSTILE_SECRET") => runInNewContext(
    `${outputText}\nsecret(name, env);`,
    { env, name, countryCodes: [], Error, ...(processEnv === undefined ? {} : { process: { env: processEnv } }) },
  );
  assert.equal(resolve({ TURNSTILE_SECRET_KEY: " binding-alias " }), "binding-alias");
  assert.equal(resolve({}, { TURNSTILE_SECRET_KEY: " process-alias " }), "process-alias");
  assert.equal(resolve({ TURNSTILE_SECRET_KEY: "binding-alias" }, { TURNSTILE_SECRET_KEY: "process-alias" }), "binding-alias");
  assert.equal(resolve({ TURNSTILE_SECRET: " binding-primary ", TURNSTILE_SECRET_KEY: "alias" }, { TURNSTILE_SECRET: "process-primary" }), "binding-primary");
  assert.equal(resolve({ TURNSTILE_SECRET_KEY: "alias" }, { TURNSTILE_SECRET: " process-primary " }), "process-primary");
  assert.equal(resolve({ TURNSTILE_SECRET: " ", TURNSTILE_SECRET_KEY: " " }, { TURNSTILE_SECRET: " ", TURNSTILE_SECRET_KEY: " process-alias " }), "process-alias");
  for (const [env, processEnv] of [[{}, undefined], [{ TURNSTILE_SECRET_KEY: " " }, { TURNSTILE_SECRET_KEY: " " }]]) {
    assert.throws(() => resolve(env, processEnv), { cause: "CONFIG_MISSING_SECRET: TURNSTILE_SECRET" });
  }
  for (const name of ["CONTACT_FROM", "CONTACT_TO"]) {
    assert.throws(() => resolve({ TURNSTILE_SECRET_KEY: "alias" }, {}, name), { cause: `CONFIG_MISSING_SECRET: ${name}` });
  }
});

test("contact delivery handles configuration, optional reply addresses, and diagnostics", async () => {
  const source = await readFile(new URL("../src/pages/api/contact.ts", import.meta.url), "utf8");
  const outputText = stripTypeScriptTypes(source)
    .replace(/^import .*;$/gm, "")
    .replace(/export const /g, "const ");
  const sent = [];
  const logs = [];
  const env = {
    CONTACT_RATE_LIMITER: { limit: async () => ({ success: true }) },
    EMAIL: { send: async (payload) => sent.push(payload) },
  };
  const exports = {};
  const processEnv = { TURNSTILE_SECRET: "test-secret", CONTACT_FROM: "sender@notify.whoisjk.me", CONTACT_TO: "inbox@example.com" };
  runInNewContext(`${outputText}\nexports.POST = POST;`, {
    exports, env, countryCodes: ["PH"], Response, TextDecoder, AbortSignal, crypto, Error,
    process: { env: processEnv },
    console: { error: (...args) => logs.push(args), info: () => {} },
    fetch: async (_url, options) => {
      assert.equal(JSON.parse(options.body).secret, env.TURNSTILE_SECRET || processEnv.TURNSTILE_SECRET);
      return Response.json({ success: true });
    },
  });
  const submit = (email = "") => exports.POST({ request: new Request("https://whoisjk.me/api/contact", {
    method: "POST", headers: { origin: "https://whoisjk.me", "content-type": "application/json" },
    body: JSON.stringify({ name: "Visitor", country: "PH", message: "Hello", email, "cf-turnstile-response": "test-token" }),
  }) });
  const expectDiagnostic = async (status, tag) => {
    const count = sent.length;
    const response = await submit();
    assert.equal(response.status, status);
    const { message } = await response.json();
    assert.match(message, /Reference [0-9a-f]{8}\./);
    assert.ok(message.endsWith(`(${tag})`), message);
    assert.doesNotMatch(message, /test-secret|binding-secret|inbox@example.com|private provider detail/);
    assert.equal(sent.length, count);
  };
  assert.equal((await submit()).status, 200);
  assert.equal(Object.hasOwn(sent[0], "replyTo"), false);
  assert.equal(sent[0].from, processEnv.CONTACT_FROM);
  env.TURNSTILE_SECRET = "binding-secret";
  env.CONTACT_FROM = "binding@NOTIFY.WHOISJK.ME";
  assert.equal((await submit("reply@example.com")).status, 200);
  assert.equal(sent[1].replyTo, "reply@example.com");
  assert.equal(sent[1].from, env.CONTACT_FROM);
  for (const from of ["sender@WHOISJK.ME", "sender@sub.notify.whoisjk.me"]) {
    env.CONTACT_FROM = from;
    assert.equal((await submit()).status, 200);
    assert.equal(sent.at(-1).from, from);
  }
  for (const from of ["sender@example.com", "sender@evilwhoisjk.me", "sender@notify.whoisjk.me.example.com"]) {
    env.CONTACT_FROM = from;
    await expectDiagnostic(503, "INVALID_SENDER_DOMAIN");
    assert.ok(logs.at(-1)[1].requestId);
  }
  env.CONTACT_FROM = "binding@notify.whoisjk.me";
  for (const name of ["CONTACT_FROM", "CONTACT_TO"]) {
    const previous = env[name];
    env[name] = "invalid-email";
    await expectDiagnostic(503, "INVALID_EMAIL_CONFIG");
    env[name] = previous;
  }
  for (const binding of [undefined, {}, { send: "uncallable" }]) {
    env.EMAIL = binding;
    await expectDiagnostic(503, "EMAIL_BINDING_UNAVAILABLE");
    assert.equal(logs.at(-1)[0], "[contact] missing or unconfigured EMAIL binding");
    assert.ok(logs.at(-1)[1].requestId);
  }
  env.EMAIL = { send: async () => { throw "delivery rejected"; } };
  await expectDiagnostic(502, "DELIVERY_REJECTED");
  assert.equal(logs.at(-1)[1].message, "delivery rejected");
  assert.equal(logs.at(-1)[1].details, "delivery rejected");
  for (const code of ["E_SENDER_NOT_VERIFIED", "E_RECIPIENT_NOT_ALLOWED", "E_SENDER_DOMAIN_NOT_AVAILABLE", "E_RATE_LIMIT_EXCEEDED", undefined, 42, "private provider detail"]) {
    env.EMAIL = { send: async () => { throw Object.assign(new Error("private provider detail"), { code }); } };
    await expectDiagnostic(502, typeof code === "string" && code.startsWith("E_") ? code : "DELIVERY_REJECTED");
  }
  for (const name of ["TURNSTILE_SECRET", "CONTACT_FROM", "CONTACT_TO"]) {
    const previousBinding = env[name];
    const previousFallback = processEnv[name];
    delete env[name];
    delete processEnv[name];
    await expectDiagnostic(503, `CONFIG_MISSING_SECRET: ${name}`);
    const diagnostic = logs.at(-1)[1];
    assert.equal(diagnostic.message, `Missing runtime secret: ${name}`);
    assert.match(diagnostic.stack, /Missing runtime secret/);
    assert.equal(diagnostic.details.message, diagnostic.message);
    assert.ok(diagnostic.requestId);
    env[name] = previousBinding;
    processEnv[name] = previousFallback;
  }
  Object.defineProperty(env, "CONTACT_FROM", { get: () => { throw new Error("private provider detail"); } });
  await expectDiagnostic(503, "SUBMISSION_ERROR: Error");
});

const plain = async (path) => stripTypeScriptTypes(await readFile(new URL(path, import.meta.url), "utf8")).replace(/^export /gm, "");

test("the playable mat can be cleared, lost, and paused", async () => {
  const load = runInNewContext(`${await plain("../src/lib/mat-game.ts")}\n({ createGame, move, fire, tick });`);
  const { createGame, move, fire, tick } = load;

  const game = createGame();
  move(game, "left");
  assert.equal(game.player.x, 5, "nothing moves before play starts");
  game.status = "playing";
  const seeds = game.seeds;
  move(game, "left");
  assert.equal(game.player.x, 4);
  assert.equal(game.seeds, seeds - 1);
  move(game, "down");
  assert.equal(game.player.y, 13, "the edge stops the player");

  // Bricks break and steel does not.
  const wall = createGame();
  Object.assign(wall, { status: "playing" });
  Object.assign(wall.player, { x: 4, y: 13, facing: "up" });
  assert.equal(wall.grid[12][4], "b");
  fire(wall);
  tick(wall);
  assert.equal(wall.grid[12][4], " ");
  Object.assign(wall.player, { x: 1 });
  fire(wall);
  tick(wall);
  assert.equal(wall.grid[12][1], "#");

  // Every seed can be reached once the bricks are open.
  const reach = createGame();
  const seen = new Set();
  const queue = [[5, 13]];
  while (queue.length) {
    const [x, y] = queue.pop();
    if (y < 3 || seen.has(`${x},${y}`) || !reach.grid[y]?.[x] || reach.grid[y][x] === "#") continue;
    seen.add(`${x},${y}`);
    queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
  reach.grid.forEach((line, y) => line.forEach((cell, x) => {
    if (cell === ".") assert.ok(seen.has(`${x},${y}`), `seed ${x},${y} is walled in`);
  }));

  const last = createGame();
  last.status = "playing";
  last.seeds = 1;
  move(last, "left");
  assert.equal(last.status, "won");

  const idle = createGame();
  idle.status = "playing";
  for (let step = 0; step < 5000 && idle.status === "playing"; step += 1) tick(idle);
  assert.equal(idle.status, "lost", "moths reach a player who stands still");
  assert.equal(idle.lives, 0);
});

test("weave paths cover exactly the stamped cells", async () => {
  const { motifPath, motifs } = runInNewContext(`${await plain("../src/lib/weave.ts")}\n({ motifPath, motifs });`);
  for (const [name, rows] of Object.entries(motifs)) {
    assert.equal(new Set(rows.map((row) => row.length)).size, 1, `${name} has uneven rows`);
    const path = motifPath(name);
    const drawn = [...path.d.matchAll(/h(\d+)v1/g)].reduce((sum, [, run]) => sum + Number(run), 0);
    assert.equal(drawn, rows.join("").split("#").length - 1, name);
  }
});

test("builds the personal site as a complete static document", async () => {
  const html = await readFile(new URL("../dist/client/index.html", import.meta.url), "utf8");
  assert.match(html, /<html lang="en-US">/);
  assert.match(html, /<title>JK de Guzman \| A personal field guide<\/title>/);
  assert.match(html, /A person is a collection of connections\./);
  assert.match(html, /Skip to content/);
  assert.match(html, /aria-label="Primary navigation"/);
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(html.includes(`id="${id}"`), `missing #${id}`);
  assert.equal(html.match(/<h1/g).length, 1);
  for (const fact of ["Philippines", "November 21", "Scorpio", "Dragon", "Raised Catholic", "2016", "Around 2020", "2022 to 2023", "Reformed", "Calvinist",
    "taught English online since 2019", "Windows 95", "Nothing Phone (3)", "CMF Buds Pro 2", "Fedora Kinoite", "Podman", "Battle City", "Pac-Man", "Galaga",
    "CliftonStrengths", "Maximizer", "Connectedness", "Input", "Belief", "Individualization", "Country or territory"]) {
    assert.ok(html.includes(fact), `missing: ${fact}`);
  }

  // Privacy and voice.
  const emailPattern = /\b[\w.%+-]+@[\w.-]+\.[A-Z]{2,}\b/i;
  assert.doesNotMatch(html, /private-words-removed/i);
  assert.doesNotMatch(html, emailPattern);
  assert.doesNotMatch(html, /mailto:|iamjk/i);
  assert.doesNotMatch(html, /[\u2013\u2014]/, "public copy uses no en or em dashes");

  // The Content Security Policy blocks inline scripts and handlers.
  for (const [tag] of html.matchAll(/<script[^>]*>/g)) assert.match(tag, / src="\/_astro\/[^"]+\.js"/);
  assert.doesNotMatch(html, / style=| on[a-z]+="/i);

  assert.match(html, /data-turnstile/);
  assert.match(html, /name="website"/);
  assert.match(html, /name="startedAt"/);
  assert.match(html, /action="\/api\/contact"/);
  assert.match(html, /aria-live="polite"/);

  const form = await readFile(new URL("../src/scripts/contact-form.ts", import.meta.url), "utf8");
  assert.match(form, /turnstile\/v0\/api\.js\?render=explicit/);
  assert.match(form, /action: "turnstile-spin-v2"/);
  const source = await readFile(new URL("../src/pages/index.astro", import.meta.url), "utf8");
  assert.match(source, /TURNSTILE_SITE_KEY/);
  assert.doesNotMatch(`${source}${form}`, /0x4AAAAAA|is:inline/);

  const endpoint = await readFile(new URL("../src/pages/api/contact.ts", import.meta.url), "utf8");
  assert.match(endpoint, /siteverify/);
  assert.match(endpoint, /result\.success === true/);
  assert.match(endpoint, /EMAIL\.send/);
  assert.match(endpoint, /!runtimeEnv\.EMAIL \|\| typeof runtimeEnv\.EMAIL\.send !== "function"/);
  assert.doesNotMatch(endpoint, /replyTo:\s*undefined|const replyTo = email \|\| undefined/);
  assert.equal((endpoint.match(/details: error/g) || []).length, 2);
  assert.equal((endpoint.match(/stack: error instanceof Error \? error.stack/g) || []).length, 2);
  assert.match(endpoint, /requestId/);
  assert.match(endpoint, /CONTACT_RATE_LIMITER\.limit/);
  assert.match(endpoint, /cf-connecting-ip/);
  assert.match(endpoint, /origin !==/);
  assert.match(endpoint, /https:\/\/whoisjk\.me/);
  assert.match(endpoint, /result\.hostname === "whoisjk\.me"/);
  assert.match(endpoint, /subject: .*whoisjk\.me/);
  assert.match(endpoint, /application/);
  assert.doesNotMatch(endpoint, /api\.resend\.com|RESEND_/);
  assert.doesNotMatch(endpoint, /removed@example\.com|removed@example\.com/);

  const middleware = await readFile(new URL("../src/middleware.ts", import.meta.url), "utf8");
  assert.match(middleware, /Content-Security-Policy/);
  assert.match(middleware, /private, no-store/);
  assert.match(middleware, /Strict-Transport-Security/);

  const staticHeaders = await readFile(new URL("../public/_headers", import.meta.url), "utf8");
  assert.match(staticHeaders, /Content-Security-Policy/);
  assert.match(staticHeaders, /X-Frame-Options: DENY/);

  const astroConfig = await readFile(new URL("../astro.config.mjs", import.meta.url), "utf8");
  assert.match(astroConfig, /checkOrigin:\s*true/);

  const wranglerConfig = JSON.parse(await readFile(new URL("../wrangler.jsonc", import.meta.url), "utf8"));
  assert.equal(wranglerConfig.keep_vars, true);

  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /min-height:\s*44px/);
  assert.match(css, /min-height:\s*48px/);
  assert.match(css, /:focus-visible/);
  assert.doesNotMatch(css, /box-shadow|backdrop-filter|filter:\s*blur|url\(["']?https?:/i);

  const caddy = await readFile(new URL("../deploy/Caddyfile.example", import.meta.url), "utf8");
  assert.match(caddy, /header_up Host \{host\}/i);
  assert.match(caddy, /Strict-Transport-Security/i);
  assert.match(caddy, /Cross-Origin-Resource-Policy/i);
  assert.match(caddy, /path \/api\/\*/i);
  assert.match(caddy, /CDN-Cache-Control "no-store"/i);
  assert.match(caddy, /Cache-Control "private, no-store"/i);
  assert.match(caddy, /request_body @whoisjk_api/i);
  assert.match(caddy, /max_size 16KB/i);
  assert.doesNotMatch(caddy, /Cache-Control "public, max-age=/i);
  assert.doesNotMatch(caddy, /root \* \/srv\/|file_server/i);
  assert.match(caddy, /^whoisjk\.me \{/);
  assert.match(caddy, /reverse_proxy whoisjk-me:4321/);

  const quadlet = await readFile(new URL("../deploy/whoisjk-me.container.example", import.meta.url), "utf8");
  assert.match(quadlet, /DropCapability=all/);
  assert.doesNotMatch(quadlet, /RESEND_/);
  assert.match(quadlet, /Cloudflare Workers Builds/);
  assert.match(quadlet, /ContainerName=whoisjk-me/);

  const deployConfig = await readFile(new URL("../deploy/whoisjk-me.local.conf.example", import.meta.url), "utf8");
  assert.match(deployConfig, /DEPLOY_VPS_PATH="\/home\/jk\/whoisjk-me"/);
  for (const name of await readdir(new URL("../deploy/", import.meta.url))) {
    assert.doesNotMatch(name, /iamjk/i);
    assert.doesNotMatch(await readFile(new URL(`../deploy/${name}`, import.meta.url), "utf8"), /iamjk/i);
  }

  const deployment = await readFile(new URL("../scripts/deploy-vps.sh", import.meta.url), "utf8");
  assert.match(deployment, /VPS deployment is retired: this project now deploys to Cloudflare Workers/);
  assert.match(deployment, /CLOUDFLARE_WORKERS_DEPLOYMENT\.md/);
  assert.doesNotMatch(deployment, /rsync|podman|systemctl|ssh/);

  const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");
  const security = await readFile(new URL("../SECURITY.md", import.meta.url), "utf8");
  assert.doesNotMatch(`${readme}\n${security}`, /removed@example\.com|removed@example\.com/);

  const favicon = await readFile(new URL("../public/favicon.svg", import.meta.url), "utf8");
  assert.match(favicon, /#0b4a3a/i);
});
