# Cloudflare Workers deployment

Production deploys use Cloudflare Workers Builds, the native GitHub
integration for this Astro Worker. A push to `main` in
`ItsAdventureTime/whoisjk-me` runs the managed build and deploy process; no
local Wrangler login is needed. The older server setup was removed on 2026-12-26.

## Repository configuration

The checked-in configuration is the source of truth for the Workers build:

- Worker name: `whoisjk-me`
- Wrangler entrypoint: `@astrojs/cloudflare/entrypoints/server`
- Build command: `pnpm run build` (`astro build`)
- Node engine: `>=24.18.0`
- Package manager: `pnpm@11.15.1`
- Production branch: `main`
- Bindings: none beyond the static assets. The site has no contact form.

When Workers Builds runs, it uses the Wrangler version declared in
`package.json` and the Worker name in `wrangler.jsonc`. Keep those names
identical or the build will fail.

Top-level `"keep_vars": true` in `wrangler.jsonc` keeps any variable set in the
dashboard during a deployment. The site reads none today. See
[Wrangler configuration](https://developers.cloudflare.com/workers/wrangler/configuration/#source-of-truth).

## One-time Cloudflare setup

1. Open Cloudflare Dashboard → **Workers & Pages** → **Create an app** →
   **Continue with GitHub**. Cloudflare may label this flow **Create
   application** → **Get started** next to **Import a repository**.
2. Authorize the Cloudflare Workers and Pages GitHub app for the account or
   organization that owns `ItsAdventureTime/whoisjk-me`.
3. Select `ItsAdventureTime/whoisjk-me`, then configure the project with:

   | Setting | Value |
   | --- | --- |
   | Production branch | `main` |
   | Root directory | `/` |
   | Build command | `pnpm run build` |
   | Deploy command | `npx wrangler deploy` (default) |

   Workers Builds uses the Wrangler version from `package.json`; do not add a
   second CI workflow or commit Cloudflare API credentials.
4. Save and deploy once. Confirm the Worker is named `whoisjk-me` and that the
   first build completes successfully.

For an existing Worker, use Workers & Pages → `whoisjk-me` → **Settings** →
**Builds** → **Connect**, then select the same repository and settings.

## Variables and secrets

The site needs none. The contact form was removed on 2026-12-26, and Juan Karlo
deleted its Turnstile variables, its Turnstile widget, and its email sending
setup from the dashboard. Do not add them again.

## Custom domain

After the Worker exists, attach the production domain in Workers & Pages →
`whoisjk-me` → **Settings** → **Domains & Routes** → **Add** → **Custom
Domain**. Enter `whoisjk.me` and confirm the DNS record and certificate are
created by Cloudflare. Remove any obsolete Pages custom-domain attachment
before adding the Worker custom domain if Cloudflare reports a conflict.

## Search engines and AI agents

The build publishes `public/sitemap.xml` and `public/robots.txt`. Cloudflare
adds its managed rules above ours, so the live `robots.txt` is longer than the
file in this repository. On 2026-12-26 those rules allowed search and told AI
training crawlers, such as GPTBot, ClaudeBot, and Google-Extended, to stay away.

To change them, go to **Security** → **Settings**, filter by **Bot traffic**,
and open **AI Crawler and Agent access policies**. Search, Agent, and Training
each have their own setting. Do not copy Cloudflare's rules into
`public/robots.txt`.

A sitemap is a hint, and no search engine promises to index a page because of
it. Submit `https://whoisjk.me/sitemap.xml` once in Google Search Console and
once in Bing Webmaster Tools to see when it was read and whether it had errors.

## Normal release

Run the deterministic local gate before publishing a release:

```bash
jk-sbx-project implement 'pnpm run check'
jk-sbx-project implement 'pnpm test'
```

Then review and publish the commit:

```bash
git diff --check
git remote -v
git add <reviewed-files>
git commit -m "Describe the change"
git push origin main
```

The push triggers Workers Builds. Follow the build in the Cloudflare Dashboard
or the GitHub check run, then verify `https://whoisjk.me/`: the games screen,
the remote, the guide, the photographs, and the five social links. Open
`https://whoisjk.me/credits/` and `https://whoisjk.me/sitemap.xml` too.

The build converts 147 photographs to AVIF and WebP. Without a cache that takes
a few minutes, and Workers Builds stops a build after 20 minutes. With a warm
cache it takes seconds.

Do not run `wrangler deploy` locally. Workers Builds is the only way this site
goes live.

## Troubleshooting and rollback

- If a build fails, open the Worker’s **Settings** → **Builds** logs and the
  GitHub check run; confirm the root directory is `/`, the build command is
  `pnpm run build`, and the Worker name is `whoisjk-me`.
- If a deployment is unhealthy, stop publishing new commits and roll back to
  the last known-good Worker deployment from the Cloudflare Dashboard. Verify
  the homepage after the rollback.

## Official references

- [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/)
- [Workers Builds configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)
- [Managed robots.txt](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/)
- [AI Crawler and Agent access policies](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/)
- [Build and submit a sitemap, Google Search Central](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Workers GitHub integration](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/)
- [Workers Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
