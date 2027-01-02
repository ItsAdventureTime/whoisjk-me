# Maintaining the site

How to change the content without breaking the page. [DESIGN.md](../DESIGN.md) covers how it should look, and [SECURITY.md](../SECURITY.md) lists what it never says.

## Change a channel

1. Add or edit its row in `src/lib/channels.ts`. The remote, the guide, and the numbering follow that list.
2. Put its content in a `<Channel id="...">` block in the matching component: `Me.astro`, `Shows.astro`, or `Films.astro`.
3. Give it one style block in `app/me.css`, `app/shows.css`, or `app/films.css`, with its own scroll motion in the block at the end of the same file. The shared depth comes from `app/motion.css` by itself.
4. If you change a title, run the tests. They fail when its font file lacks a letter. Then change its row in `scripts/fetch-fonts.py` and fetch it again.

## Write

Use first person and American English, with no em or en dashes in public copy. Faith stays in the Faith section. Everywhere else, connect the subject to his personality, how he thinks, or his experiences. Say early how it connects to Juan Karlo, and give only as much of its story as that needs. Most visitors scan, so open with one line that holds the point, then add two to four short lines. Each is its own paragraph with one idea and at most 18 words. Do not add a fact about Juan Karlo that Juan Karlo has not supplied.

The facts about all 28 titles were checked on the web on December 26, 2026. Two of them will go out of date:

| Channel | Text to revisit | When |
| --- | --- | --- |
| The Morning Show | The final season "starts on March 31, 2027" | After that date |
| Avatar: The Last Airbender | The last season is "due in 2027", and its years read "2024 to now" | When Netflix releases it |

## Add a photograph or a logo

Astro turns each photograph into AVIF and WebP files in several widths, so visitors download only the size they need.

1. Pick a file with an open license or in the public domain. Read its page, because some files carry a watermark or a doubtful license.
2. Remove the camera data. Blur license plates, and blur anything that names a place in the Philippines.
3. Save it as a JPEG, 1920 to 2560 pixels wide, in `src/photos/`. Use a WebP when part of the picture is transparent, like the plastic chair, or the dust storm that fades out at the top.
4. Add its title, author, license, source, and your edits to `src/photos/credits.json`. A test fails when a picture has no credit. Logos work the same way in `src/logos/`, as an SVG whenever you can get one. A small PNG looks blurred at title size.
5. Check that its scene still has two pictures or fewer. Place it with `<Photo name="..." />`, and set `sizes` to the width it really takes up. Add `tall` when a wide photo fills a phone screen, so phones get a sharp portrait crop.

When a moving photo needs a tint or a faded edge, edit the file. A CSS `filter` or `mask` on a moving picture is slow on a phone.

Inside `Photo.astro`, read the size of a photo from `size` and never from the import. Astro publishes the full original of any import whose width or height was read, and that added 70 MB of unused files to the build.

Do not add film stills, posters, or character art. A line such as "no copyright infringement intended" gives no permission. Official posters and websites are a reference for the lettering, the colors, and the choice of photograph, and nothing from them goes on the page.

## Change a typeface

All typefaces are self-hosted. They are under the SIL Open Font License 1.1, except Cubao Free, which has a section of its own below. A channel's typeface loads when the visitor gets near that channel. Most title typefaces are cut to the letters of that title, so a new letter needs a new download:

```bash
python3 scripts/fetch-fonts.py orbitron
```

## Change the words on a sign

The boards on 02 and Juan Karlo's name are in Cubao Free. The full font isn't in Git, because its page allows personal and commercial use but doesn't mention sharing the file. It is in `fonts-source/` on Juan Karlo's machine. Anyone else can get it from [Aaron Amar's page](https://aaronamar.gumroad.com/l/cubaofreev2). `scripts/cut-cubao.py` cuts it to capitals, numbers, and a few marks, so new words need no new file.

Each line of a board is stretched to the same width. To change one:

1. Edit its lines in `facts`, in `src/components/Me.astro`.
2. Open the site, paste this into the browser console, and put your own lines and width in the last row. The width counts letter heights, and 7 to 8.2 suits a board.
3. Copy the numbers into the row of that board in `app/me.css`.

```js
await document.fonts.load("100px Cubao");
const line = document.querySelector("#find-me h2").appendChild(document.createElement("span"));
line.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;font:400 100px Cubao;text-transform:uppercase";
const stretch = (words, width) => {
  let [low, high] = [63.7, 177.2];
  line.textContent = words;
  for (let turn = 0; turn < 24; turn += 1) {
    const middle = (low + high) / 2;
    line.style.fontStretch = `${middle}%`;
    if (line.getBoundingClientRect().width / 100 < width) low = middle; else high = middle;
  }
  return low.toFixed(1);
};
["Teaching English", "online since 2019"].map((words) => stretch(words, 8.2));
```

An answer of 63.7 or 177.2 means the line can't reach that width. Choose another width for the board, or break the lines elsewhere.

## Read the visitor numbers

Cloudflare has them, on the [Web Analytics page](https://dash.cloudflare.com/?to=/:account/web-analytics) of its dashboard. Cloudflare adds the script by itself, and the Content Security Policy in `src/middleware.ts` and `public/_headers` lets it run.

Ad blockers and some private DNS services block `static.cloudflareinsights.com`. The browser then shows a network error in the console, and that visit isn't counted. The page works the same. To count your own visits, allow that address in the blocker.

## Keep the sitemap current

`public/sitemap.xml` lists the two pages by hand. After a change to the words, pictures, or links on a page, set its `lastmod` to that day. Leave the date alone for styling and code, because Google ignores dates that move without a real change. If you add a page, add it here with its canonical address. A test fails when the sitemap and the built pages differ. List a new page in `scripts/markdown.mjs` too, and give it its `Link` headers in `public/_headers`. The Markdown copies and `llms.txt` update themselves with every build.

The date does two more jobs. The home page repeats it for search engines as `dateModified`, and a push that changes `public/sitemap.xml` starts the workflow in `.github/workflows/indexnow.yml`, which tells Bing and others that the page is new. [Deployment](DEPLOYMENT.md#tell-search-engines-about-a-change) explains how.

## Update a package

Dependabot alerts are on, so GitHub lists packages with a known security problem under the repository's security tab. It doesn't open pull requests by itself. Update the package, run the checks below, and push the new `pnpm-lock.yaml` with `package.json`. After a new version of Wrangler, run `pnpm cf:types` first.

Three things to know, as of January 1, 2027:

- `@astrojs/cloudflare` stays on version 14. Version 15 replaces `wrangler.jsonc` with `cloudflare.config.ts` and Wrangler with a new tool called `cf`, so the deploy command in Cloudflare has to change in the same step.
- The alerts for `css-what` and `domutils` stay open. They come with SVGO, which Astro installs and this site doesn't use, and SVGO has no version with the fix yet.
- `pnpm-workspace.yaml` replaces `ws` 8.23.1 with 8.23.4. Wrangler and the Astro adapter use `ws` in their local test server and still ask for the older version, which has four known security problems. After an update of both, run `pnpm why ws` without the `overrides` lines. When it shows 8.23.4 or newer, leave them out for good.

## Retake the screenshots

When the look of a channel changes, check three places that show it:

| Picture | Where people see it | Size |
| --- | --- | --- |
| `docs/images/` | The README. `preview.jpg` is the large one at the top | 1280 pixels wide, and 390 by 844 for phones |
| `public/share.jpg` | A link to whoisjk.me in a message or a post | 1200 by 630 |
| The social preview on GitHub | A link to the repository | 1280 by 640, a copy of `preview.jpg` |

GitHub keeps the last one outside the repository. Upload it by hand in the repository's **Settings**, under **General**, then **Social preview**. Describe what each new picture shows in its `alt` text.

## Retire a file

When nothing uses a file any more, move it to `obsolete-for-deletion-v2/`. Git ignores that folder, so the file leaves the repository and stays on your machine until you delete it. Older versions are also in the Git history.

Everything in `obsolete-for-deletion-v2/` can go. The older `obsolete-for-deletion/` holds one private settings file, so look at it before you delete that folder.

Search for its name first, in the code and in the documents:

```bash
git grep -n "old-name"
```

Then run the tests. They fail when a photograph or logo still has an entry in `credits.json` without a file, or the other way around.

If you add a tool that writes files of its own, give them a line in `.gitignore`. This command lists files that are ignored and in the repository at the same time. It should print nothing:

```bash
git ls-files -ci --exclude-standard
```

## Before you commit

Run the checks:

```bash
pnpm check
```

```bash
pnpm test
```

On Juan Karlo's machine, project code runs in a container, so each command goes through a launcher:

```bash
jk-sbx-project implement 'pnpm test'
```

To see the built site with its real headers, run `pnpm cf:dev`. It starts Cloudflare's own local server.

After a visual change, also look at the page on a phone, at 320 pixels wide, on a desktop at 1280 and 1920 pixels wide, with the keyboard alone, with the pause button pressed, and with reduced motion turned on. Then run the [privacy scan](../SECURITY.md#privacy-scan).
