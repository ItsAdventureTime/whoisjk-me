# whoisjk.me

The personal website of Juan Karlo "JK" de Guzman. It introduces the person: his faith, teaching, curiosity about systems, childhood games, strengths, reading, and habits. Professional work belongs on onekarlo.com.

The page is drawn as a banig, a handwoven mat from the Philippines. Every picture is made of the same square cell, and one of the mats is a small playable game.

## How it is built

- Astro 7.2.9 with the Cloudflare Workers adapter. The homepage is prerendered. `POST /api/contact` runs in the Worker.
- TypeScript 6.0.3, Wrangler 4.127.1, pnpm 11.15.1, Node 24.18.0 or later.
- Cloudflare Turnstile checks the contact form, and Cloudflare Email Service delivers it.
- There is no database, analytics, tracker, animation library, or remote font.

| Path | What it holds |
| --- | --- |
| `src/pages/index.astro` | Page content, metadata, and which picture goes where |
| `src/components/Picture.astro` | Draws one picture as SVG at build time |
| `src/lib/weave.ts` | Every picture, one character per woven cell |
| `src/lib/mat-game.ts` | Game rules, with no browser code |
| `src/scripts/mat-game.ts` | Game drawing, keys, and buttons |
| `src/scripts/contact-form.ts` | Turnstile and form submission |
| `src/pages/api/contact.ts` | Contact endpoint |
| `src/middleware.ts`, `public/_headers` | Security headers |
| `app/globals.css`, `app/fonts/` | Styles and the two self-hosted fonts |
| `tests/rendered-html.test.mjs` | Checks on the built page, game, endpoint, and headers |

## Run the checks

Project code runs in its Docker Sandbox:

```bash
jk-sbx-project implement './scripts/sandbox-node.sh --with-pnpm pnpm install --frozen-lockfile'
```

```bash
jk-sbx-project implement './scripts/sandbox-node.sh --with-pnpm pnpm run check'
```

```bash
jk-sbx-project implement './scripts/sandbox-node.sh --with-pnpm pnpm test'
```

`check` validates the Worker types and Astro files. `test` builds the site and then tests the output. After a visual change, also look at the page at desktop, phone, and 320-pixel widths, with the keyboard alone, and with reduced motion turned on.

## Release

A push to `main` deploys to production through Cloudflare Workers Builds. Follow [RELEASE_WORKFLOW.md](RELEASE_WORKFLOW.md). Dashboard setup, variables, and rollback are in [CLOUDFLARE_WORKERS_DEPLOYMENT.md](CLOUDFLARE_WORKERS_DEPLOYMENT.md).

The files in `deploy/` and `scripts/deploy-vps.sh` belong to a retired VPS setup. Do not use them for a release.

## Before you edit the content

- [PRODUCT.md](PRODUCT.md) says who the site is for and which facts are confirmed.
- [DESIGN.md](DESIGN.md) describes the visual system.
- [SECURITY.md](SECURITY.md) lists what must never be published.

Write in first person and American English, with no em or en dashes in public copy. Do not add a fact about JK that JK has not supplied.

## Fonts

Fredoka and Atkinson Hyperlegible Next are both licensed under the SIL Open Font License 1.1.
