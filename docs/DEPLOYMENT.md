# Deployment

A push to `main` puts the site live. [Cloudflare Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) picks up the push, runs `pnpm run build`, and deploys the Worker. Nobody runs `wrangler deploy` by hand.

GitHub Actions runs `pnpm check` and `pnpm test` on the same push. It doesn't deploy anything, and a failed run doesn't stop the deployment, so run both before you push.

## Release a change

1. Run the checks and the privacy scan listed in [MAINTAINING.md](MAINTAINING.md#before-you-commit).
2. Look at what you are about to commit:

   ```bash
   git status
   ```

   ```bash
   git diff --check
   ```

3. Commit with a [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) subject, such as `fix: keep the name clear of the list`. Start with a verb, use at most 60 characters, and leave out the full stop. When the title isn't enough, add a blank line and up to six short bullets, wrapped at 72 characters. Say what changed for visitors, or why it had to change.
4. Push:

   ```bash
   git push origin main
   ```

5. Follow the build in the Cloudflare dashboard under **Workers & Pages** → `whoisjk-me` → **Builds**, or in the check on the GitHub commit.
6. Open the [home page](https://whoisjk.me/) on a phone and a desktop, then the [credits](https://whoisjk.me/credits/) and the [sitemap](https://whoisjk.me/sitemap.xml).

The build converts more than 160 photographs to AVIF and WebP. Without a cache that took about 15 minutes on GitHub's test machine, and Workers Builds stops a build after 20 minutes. With a warm cache it takes seconds.

## Undo a release

If the live site is broken, open **Workers & Pages** → `whoisjk-me` → **Deployments** in the Cloudflare dashboard and roll back to the last good one. Then fix the problem in a new commit. If a build fails, the previous version stays live, and the build log says why.

## How it is set up

| Setting | Value |
| --- | --- |
| Repository | `ItsAdventureTime/whoisjk-me` |
| Production branch | `main` |
| Root directory | `/` |
| Build command | `pnpm run build` |
| Deploy command | `npx wrangler deploy` |
| Custom domain | `whoisjk.me` |
| Variables and secrets | None |

The Worker name in the dashboard and in `wrangler.jsonc` must be the same, or the build fails. The Wrangler version comes from `package.json`. `keep_vars` in `wrangler.jsonc` keeps any variable set in the dashboard, although the site reads none today.

To connect a new Worker, open **Workers & Pages** → **Create** → **Import a repository**, pick this one, and enter the settings above. Add the domain afterward under **Settings** → **Domains & Routes**.

## Search engines and AI agents

The build publishes `public/sitemap.xml` and `public/robots.txt`. Cloudflare adds its managed rules above ours, so the live `robots.txt` is longer than the file in this repository. On December 26, 2026, those rules allowed search and told AI training crawlers, such as GPTBot, ClaudeBot, and Google-Extended, to stay away.

To change them, go to **Security** → **Settings**, filter by **Bot traffic**, and open **AI Crawler and Agent access policies**. Do not copy Cloudflare's rules into `public/robots.txt`.

On December 31, 2026, Cloudflare answered GPTBot and ClaudeBot with an error 403. Both collect text for training. The agents that search or read a page for somebody got in: OAI-SearchBot, ChatGPT-User, Claude-User, Claude-SearchBot, PerplexityBot, Googlebot, and Bingbot.

Every build also writes the site for assistants:

| Address | What it is |
| --- | --- |
| [`/index.md`](https://whoisjk.me/index.md) | The home page in Markdown, every channel in order |
| [`/credits/index.md`](https://whoisjk.me/credits/index.md) | The credits in Markdown |
| [`/llms.txt`](https://whoisjk.me/llms.txt) | What the site is, with a link to each channel, in the format of [llmstxt.org](https://llmstxt.org) |

`scripts/markdown.mjs` makes them from the finished pages, so there is no second text to keep up to date. The pages point to their copies with a `<link rel="alternate">` and a `Link` header, and `public/_headers` names the real page as the canonical address of each copy. The copies stay out of the sitemap for the same reason.

The home page also describes itself in the vocabulary of schema.org, as a `ProfilePage` about a `Person`, inside a `WebSite` with the name Google can show above a result. Its facts are in `src/pages/index.astro`. Add only what a visitor can also read on the page, and never a birth date.

Google says it [ignores `llms.txt` and Markdown copies](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), so they do nothing for the ranking there. They are for assistants that open the site on somebody's behalf. The pages don't send Markdown from their own address to a program that asks for it, because a Worker would then have to run for every visitor.

## Tell search engines about a change

Bing, Yandex, Naver, Seznam, and Yep share a system called [IndexNow](https://www.indexnow.org/documentation). A site sends them the address of a changed page, and they can visit it the same day.

A push to `main` that changes `public/sitemap.xml` starts `.github/workflows/indexnow.yml`. It runs `scripts/indexnow.mjs`, which waits up to 20 minutes until the new sitemap is live, then sends the pages with the newest date. To send them again by hand, open **Actions** → **Tell search engines** → **Run workflow**.

The key is the text file with 32 characters in `public/`. It proves that the sender controls the site, and it is meant to be public. To replace it, delete the file and add a new one whose name and content are the same 32 characters, from 0 to 9 and a to f.

Google doesn't take part. It finds changes through the sitemap on its own schedule, which [takes a few days to a few weeks](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl). The only way to ask Google directly is Search Console, with the sitemap report or **Request indexing** on a page.

In **AI Crawler and Agent access policies**, leave training on **Allow** or **Disallow**. Cloudflare's **Block** for training also stops Googlebot and Bingbot, because the same visit serves search and training.

## Addresses

`public/_redirects` sends `/credits` and `/index.html` to their real addresses with a permanent 301. Without it, Cloudflare answers with a temporary redirect. A wrong address gets `src/pages/404.astro` with status 404, and search engines are told to leave that page out.

`public/share.jpg` is the picture that messaging apps and social networks show with a link, 1200 by 630 pixels. After you replace it, change its description in `src/pages/index.astro`.

## References

- [Workers Builds configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)
- [Workers custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
- [Managed robots.txt](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/)
- [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
