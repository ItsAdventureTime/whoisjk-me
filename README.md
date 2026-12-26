# whoisjk.me

The personal website of Juan Karlo de Guzman. It introduces the person: the games he grew up on, his faith, his teaching, how he thinks, and the shows and films he loves. Professional work belongs on onekarlo.com.

The page is a family TV with 34 channels. Every section fills the screen with its own colors, typeface, layout, and motion. Every channel after the first is built on real photographs, and a small remote stays in the corner to move between them. The first channel is one game screen shared by six Family Computer games, all driven by one button.

## How it is built

- Astro 7.2.9 with the Cloudflare Workers adapter. Both pages are prerendered.
- TypeScript 6.0.3, Wrangler 4.127.1, pnpm 11.15.1, Node 24.18.0 or later.
- There is no form, database, analytics, tracker, animation library, or remote font. Visitors reach Juan Karlo through five social links.

| Path | What it holds |
| --- | --- |
| `src/pages/index.astro` | Metadata and the order of the parts |
| `src/pages/credits.astro` | The credits page, built from the two credit lists |
| `src/lib/channels.ts` | The list of channels: id, name, group, years, and trailers |
| `src/components/Me.astro` | The games screen, the introduction, faith, dots, teaching, computers, and habits |
| `src/components/Shows.astro` | The show listings and the twelve shows |
| `src/components/Films.astro` | The film board, the twelve films, and the social links |
| `src/components/Photo.astro`, `src/photos/` | Photographs, and `credits.json` with their sources and licenses |
| `src/components/Logo.astro`, `src/logos/` | Title logos, and their `credits.json` |
| `src/components/More.astro` | The network, the years, and the trailer button of a title, read from `channels.ts` |
| `src/components/Remote.astro`, `src/scripts/remote.ts` | The remote, the guide, and the pause button |
| `src/scripts/player.ts` | The trailer player, which loads YouTube only after a press |
| `src/lib/stage.ts` | The rules of the games screen, with no browser code |
| `src/lib/sprites.ts` | Its pixel art |
| `src/scripts/stage.ts` | Its drawing |
| `app/globals.css` | Typefaces, base styles, the remote, the guide, and the games screen |
| `app/me.css`, `app/shows.css`, `app/films.css` | One block of styles per channel |
| `src/middleware.ts`, `public/_headers` | Security headers |
| `tests/rendered-html.test.mjs` | Checks on the built page, the games screen, privacy, and headers |

## Change a channel

1. Add or edit its row in `src/lib/channels.ts`. The remote, the guide, and the numbering follow that list.
2. Put its content in a `<Channel id="...">` block in the matching component.
3. Give it one style block, with its scroll motion in the block at the end of the same file.
4. If you change a title, check its row in `scripts/fetch-fonts.py`. Most title typefaces are cut to the letters of that title, so a new letter needs a new download:

```bash
python3 scripts/fetch-fonts.py podkova
```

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

`check` validates the Worker types and Astro files. `test` builds the site and then tests the output. After a visual change, also look at the page on a phone, at 320 pixels wide, on a desktop, with the keyboard alone, and with reduced motion turned on.

## Release

A push to `main` deploys to production through Cloudflare Workers Builds. Follow [RELEASE_WORKFLOW.md](RELEASE_WORKFLOW.md). Dashboard setup and rollback are in [CLOUDFLARE_WORKERS_DEPLOYMENT.md](CLOUDFLARE_WORKERS_DEPLOYMENT.md).

The files in `deploy/` and `scripts/deploy-vps.sh` belong to a retired VPS setup. Do not use them for a release.

## Before you edit the content

- [PRODUCT.md](PRODUCT.md) says who the site is for and which facts are confirmed.
- [DESIGN.md](DESIGN.md) describes the visual system.
- [SECURITY.md](SECURITY.md) lists what must never be published.

Write in first person and American English, with no em or en dashes in public copy. Give a show or film its context first, then the link to Juan Karlo. Do not add a fact about Juan Karlo that Juan Karlo has not supplied.

The facts about all 24 titles were checked on the web on December 26, 2026. Three of them will go out of date:

| Channel | Text to revisit | When |
| --- | --- | --- |
| The Morning Show | The final season "starts on March 31, 2027" | After that date |
| Avatar: The Last Airbender | The last season is "due in 2027", and its years read "2024 to now" | When Netflix releases it |
| Beavis and Butt-Head | New episodes "still arriving in 2026" | When the next season starts or the show ends |

## Photos and logos

Astro turns each photograph into AVIF and WebP files in several widths during the build, so visitors download only the size they need. To add one:

1. Pick a file with an open license or in the public domain. Read its page, because some files carry a watermark or a doubtful license.
2. Save it as a JPEG, up to 2560 pixels wide, in `src/photos/`. Start from the original file, never from a thumbnail.
3. Add its title, author, license, and source to `src/photos/credits.json`. A test fails when a picture has no credit.
4. Place it with `<Photo name="..." />`, and set `sizes` to the width it really takes up. Add `tall` when a wide photo fills a phone screen, so phones get a sharp portrait crop.

Do not add film stills, posters, or character art. A line such as "no copyright infringement intended" gives no permission. To show the real thing, link the official trailer.

## Trailers

A title's trailers sit in its row in `src/lib/channels.ts`: the YouTube video id, the channel that uploaded it, and an optional button label. Use only uploads from the studio, the network, the distributor, or a licensed trailer channel. Four titles have none, because no official upload turned up: The Wonder Years, Pirates of Silicon Valley, Jack, and Peter Pan.

## Fonts

All typefaces are self-hosted and licensed under the SIL Open Font License 1.1. A channel's typeface loads when the visitor gets near that channel.
