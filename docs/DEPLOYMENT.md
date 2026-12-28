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

## References

- [Workers Builds configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)
- [Workers custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
- [Managed robots.txt](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/)
- [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
