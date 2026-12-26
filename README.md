# whoisjk.me

**Live site: [whoisjk.me](https://whoisjk.me)** · Code under the [MIT License](LICENSE) · Words and design © Juan Karlo de Guzman

The personal website of Juan Karlo de Guzman. It introduces the person: the games he grew up on, his faith, his teaching, how he thinks, and the shows and films he loves. Professional work belongs on onekarlo.com.

The page is a family TV with 38 channels. Every section fills the screen with its own colors, typeface, layout, and motion. Every channel after the first opens onto a real photograph that fills the window, on a phone and on a desktop. The pictures have depth: they move behind the words as you scroll, and they lean with the mouse. A small remote stays in the corner to move between channels, and its pause button stops the movement. The first channel is a game screen with three machines on it, a Family Computer, MS-DOS, and Windows with The Sims, and one button plays whatever is on.

## How it is built

- Astro 7.2.9 with the Cloudflare Workers adapter. Both pages are prerendered.
- TypeScript 6.0.3, Wrangler 4.127.1, pnpm 11.15.1, Node 24.18.0 or later.
- There is no form, database, analytics, tracker, animation library, or remote font. Visitors reach Juan Karlo through five social links.

| Path | What it holds |
| --- | --- |
| `src/pages/index.astro` | Metadata and the order of the parts |
| `src/pages/credits.astro` | The credits page, built from the two credit lists |
| `src/lib/channels.ts` | The list of channels: id, name, group, and years |
| `src/components/Me.astro` | The games screen, the introduction, the faith timeline, dots, teaching, computers, and habits |
| `src/components/Shows.astro` | The television with the show listings, and the thirteen shows |
| `src/components/Films.astro` | The film board, the fifteen films, and the social links |
| `src/components/Colophon.astro` | The closing credits: owners, licenses, the Bible notice |
| `src/components/Verse.astro` | A Bible quotation with its reference and link |
| `src/components/Photo.astro`, `src/photos/` | Photographs, and `credits.json` with their sources and licenses |
| `src/components/Logo.astro`, `src/logos/` | Title logos, and their `credits.json` |
| `src/components/More.astro` | The network or director and the years of a title, read from `channels.ts` |
| `src/components/Remote.astro`, `src/scripts/remote.ts` | The remote, the guide, and the pause button |
| `src/lib/stage.ts` | The rules of the games screen, with no browser code |
| `src/lib/sprites.ts` | Its pixel art |
| `src/scripts/stage.ts`, `src/scripts/worlds.ts` | Its drawing: the Family Computer screen, then the MS-DOS and Sims screens |
| `src/scripts/lounge.ts` | Tunes the television on channel 08 to the title a visitor points at |
| `app/globals.css` | Typefaces, base styles, the remote, the guide, and the games screen |
| `app/me.css`, `app/shows.css`, `app/films.css` | One block of styles per channel |
| `app/motion.css` | The depth every channel shares: far picture, tipping floor, near words |
| `src/scripts/camera.ts` | Leans the pictures with the mouse and brings titles up word by word |
| `src/scripts/air.ts` | Dust, spores, embers, and pixie dust, on a canvas over a scene |
| `src/middleware.ts`, `public/_headers` | Security headers |
| `public/sitemap.xml`, `public/robots.txt` | The list of pages for search engines and AI agents, and the file that points to it |
| `LICENSE`, `LICENSE-CONTENT.md` | MIT for the code, and the terms of everything else |
| `tests/rendered-html.test.mjs` | Checks on the built page, the sitemap, the games screen, privacy, and headers |

## Change a channel

1. Add or edit its row in `src/lib/channels.ts`. The remote, the guide, and the numbering follow that list.
2. Put its content in a `<Channel id="...">` block in the matching component.
3. Give it one style block, with its own scroll motion in the block at the end of the same file. The shared depth comes from `app/motion.css` by itself.
4. If you change a title, check its row in `scripts/fetch-fonts.py`. Most title typefaces are cut to the letters of that title, so a new letter needs a new download:

```bash
python3 scripts/fetch-fonts.py orbitron
```

## Keep the sitemap current

`public/sitemap.xml` lists the two pages by hand. After a change to the words, pictures, or links on a page, set its `lastmod` to that day. Leave the date alone for styling and code, because Google ignores dates that move without a real change. If you add a page, add it here with its canonical address. A test fails when the sitemap and the built pages differ.

Cloudflare puts its own rules above ours in the live `robots.txt`. [CLOUDFLARE_WORKERS_DEPLOYMENT.md](CLOUDFLARE_WORKERS_DEPLOYMENT.md#search-engines-and-ai-agents) explains them.

## Run the checks

Project code runs in its Docker Sandbox, through a launcher on Juan Karlo's machine. Anywhere else, run the part between the quotes with Node 24.18 and pnpm.

```bash
jk-sbx-project implement 'pnpm install --frozen-lockfile'
```

```bash
jk-sbx-project implement 'pnpm run check'
```

```bash
jk-sbx-project implement 'pnpm test'
```

`check` validates the Worker types and Astro files. `test` builds the site and then tests the output. After a visual change, also look at the page on a phone, at 320 pixels wide, on a desktop at 1280 and 1920 pixels wide, with the keyboard alone, with the pause button pressed, and with reduced motion turned on.

## Release

A push to `main` deploys to production through Cloudflare Workers Builds. Follow [RELEASE_WORKFLOW.md](RELEASE_WORKFLOW.md). Dashboard setup and rollback are in [CLOUDFLARE_WORKERS_DEPLOYMENT.md](CLOUDFLARE_WORKERS_DEPLOYMENT.md).

## Before you edit the content

- [PRODUCT.md](PRODUCT.md) says who the site is for and which facts are confirmed.
- [DESIGN.md](DESIGN.md) describes the visual system.
- [SECURITY.md](SECURITY.md) lists what must never be published.

To split a task between two AI agents, follow [docs/ai/README.md](docs/ai/README.md). No task is open there now.

Write in first person and American English, with no em or en dashes in public copy. Give a show or film its context first, then the link to Juan Karlo. Do not add a fact about Juan Karlo that Juan Karlo has not supplied.

The facts about all 28 titles were checked on the web on December 26, 2026. Three of them will go out of date:

| Channel | Text to revisit | When |
| --- | --- | --- |
| The Morning Show | The final season "starts on March 31, 2027" | After that date |
| Avatar: The Last Airbender | The last season is "due in 2027", and its years read "2024 to now" | When Netflix releases it |
| Beavis and Butt-Head | New episodes "still arriving in 2026" | When the next season starts or the show ends |

## Photos and logos

Astro turns each photograph into AVIF and WebP files in several widths during the build, so visitors download only the size they need. To add one:

1. Pick a file with an open license or in the public domain. Read its page, because some files carry a watermark or a doubtful license.
2. Save it as a JPEG, 1920 to 2560 pixels wide, in `src/photos/`. Wikimedia's own 1920 pixel version is fine. An object cut out of its background is a WebP with a transparent background, like the plastic chair and the spinning top.
3. Add its title, author, license, and source to `src/photos/credits.json`. A test fails when a picture has no credit.
4. Place it with `<Photo name="..." />`, and set `sizes` to the width it really takes up. Add `tall` when a wide photo fills a phone screen, so phones get a sharp portrait crop.

Inside `Photo.astro`, read the size of a photo from `size` and never from the import. Astro publishes the full original of any import whose width or height was read, and that added 70 MB of unused files to the build.

Do not add film stills, posters, or character art. A line such as "no copyright infringement intended" gives no permission. Official posters and websites are a reference for the lettering, the colors, and the choice of photograph, and nothing from them goes on the page.

## Fonts

All typefaces are self-hosted and licensed under the SIL Open Font License 1.1. A channel's typeface loads when the visitor gets near that channel.

## License

The code is under the [MIT License](LICENSE). The words, the design, and the pixel art are © 2026 Juan Karlo de Guzman, all rights reserved. The photographs, logos, typefaces, and Bible quotations keep their own licenses, and [LICENSE-CONTENT.md](LICENSE-CONTENT.md) lists them.
