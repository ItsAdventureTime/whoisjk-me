# whoisjk.me

[![CI](https://github.com/ItsAdventureTime/whoisjk-me/actions/workflows/ci.yml/badge.svg)](https://github.com/ItsAdventureTime/whoisjk-me/actions/workflows/ci.yml)

The source code of [whoisjk.me](https://whoisjk.me), the personal website of Juan Karlo de Guzman. It is built with [Astro](https://astro.build) and [Vite](https://vite.dev), and runs on [Cloudflare Workers](https://workers.cloudflare.com).

[![The first screen of whoisjk.me: six pixel-art games around the word WELCOME, then the name Juan Karlo de Guzman and a list of eight sections.](docs/images/preview.jpg)](https://whoisjk.me)

The site is a family TV with 38 channels. It covers the games he grew up on, how he thinks and teaches, his Reformed Christian faith, thirteen shows, and fifteen films. Each channel fills the screen with its own picture, typeface, colors, and motion, and a small remote in the corner moves between them. One of its buttons goes straight to the bottom of the page, and from there back to the top.

## A few channels

<table>
  <tr>
    <td width="50%"><img src="docs/images/hello.jpg" alt="Channel 02: Juan Karlo de Guzman in yellow and white jeepney lettering, over a jeepney at night with purple lights inside."></td>
    <td width="50%"><img src="docs/images/faith.jpg" alt="Channel 07: Rembrandt's painting of a father holding his returned son, beside the title Grace, from beginning to end, and Psalm 27:10 in Hebrew."></td>
  </tr>
  <tr>
    <td><img src="docs/images/avatar.jpg" alt="Channel 11: photographs of ice, a rock tower, a volcano, and a mountain temple in a row, above the logo of Avatar: The Last Airbender."></td>
    <td><img src="docs/images/interstellar.jpg" alt="Channel 31: a glowing orange black hole on a dark sky, above the title Interstellar."></td>
  </tr>
</table>

On a phone, each channel is laid out again for the tall screen.

<p>
  <img src="docs/images/phone-games.jpg" width="250" alt="The first channel on a phone: the games on top, three machines to choose from, and the name in two lines.">
  <img src="docs/images/phone-faith.jpg" width="250" alt="The faith channel on a phone: the painting fills the top half and the title sits under it.">
  <img src="docs/images/phone-stranger-things.jpg" width="250" alt="The Stranger Things channel on a phone: colored lights in a dark forest, the red title, and a short story.">
</p>

## What's inside

- **Playable first screen.** Nine games on three machines, drawn as pixel art on a canvas. One button plays whatever is on.
- **Motion without a library.** Parallax and scene changes use CSS scroll-driven animations, and the cuts between channels use view transitions.
- **Made for phones too.** Channels off screen are skipped. Phones get fewer moving layers, and a device that stutters gets a lighter version by itself.
- **Accessible.** The target is WCAG 2.2 AA. There is a pause button, keyboard access throughout, and support for reduced motion.
- **Private.** There are no cookies, forms, or ads. Pictures, fonts, and styles come from the site itself, under a strict Content Security Policy. The one outside script is Cloudflare Web Analytics, which counts visits without collecting personal data.
- **Readable for assistants.** Each build also writes the site as [Markdown](https://whoisjk.me/index.md), with an [`llms.txt`](https://whoisjk.me/llms.txt) that points to it.
- **Credited.** Every photograph and logo is listed with its author and license on the [credits page](https://whoisjk.me/credits/).

## Built with

Astro 7, TypeScript 6, and plain CSS. Vite 8 comes with Astro and bundles the files. Both pages are built ahead of time, and Cloudflare Workers serves them.

GitHub's language bar puts CSS first, because the look and motion of 38 channels take the most code. The pages themselves are Astro components.

## Run it on your computer

You need Node.js 24.18 or later and [pnpm](https://pnpm.io/installation) 11.

```bash
git clone https://github.com/ItsAdventureTime/whoisjk-me.git
```

```bash
cd whoisjk-me
```

```bash
pnpm install
```

```bash
pnpm dev
```

Open `http://localhost:4321`. The site needs no environment variables or accounts.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts a local server that updates as you edit |
| `pnpm build` | Builds the site into `dist/`. The first build converts about 150 photographs, which can take 15 minutes. Later builds take seconds |
| `pnpm cf:dev` | Builds the site and serves it the way Cloudflare does, headers included |
| `pnpm check` | Checks the types and the Astro files |
| `pnpm test` | Builds the site, then tests the pages, the games, the motion, the sitemap, the Markdown copies, the credits, and the security headers |

## Where things are

| Path | What it holds |
| --- | --- |
| `src/pages/` | The home page and the credits page |
| `src/components/` | The channels: `Me.astro`, `Shows.astro`, and `Films.astro`, plus the parts they share |
| `src/lib/` | The list of channels, the rules of the games, and the pixel art |
| `src/scripts/` | What runs in the browser: the games, the remote, the camera, the dust and snow, and the check for slow devices |
| `src/photos/`, `src/logos/` | Pictures, each folder with a `credits.json` |
| `app/` | Stylesheets and typefaces |
| `public/` | Security headers, redirects, the sitemap, `robots.txt`, the icon, and the picture that apps show with a link |
| `scripts/` | The tools that download the typefaces, write the Markdown copies, and tell search engines about a change |
| `tests/` | The tests |

## Documents

- [Design](DESIGN.md): colors, type, layout, motion, and the rules that keep it light
- [Product](PRODUCT.md): who the site is for and what it may say
- [Maintaining the site](docs/MAINTAINING.md): how to change a channel, a photo, a typeface, or the sitemap
- [Deployment](docs/DEPLOYMENT.md): how a change reaches the live site, and how to undo it
- [Security and privacy](SECURITY.md): how to report a problem, and what is never published

## Contributing

This is one person's website, so its words, faith story, and design aren't open to contributions. Reports about bugs, accessibility, wrong facts, and missing credits are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to send one.

## License

The code is under the [MIT License](LICENSE). The words, the design, and the pixel art are © 2026 Juan Karlo de Guzman, all rights reserved. Photographs, logos, typefaces, and Bible quotations keep their own licenses, listed in [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
