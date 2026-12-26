# Cloudflare Workers deployment

Production deploys use Cloudflare Workers Builds, the native GitHub
integration for this Astro Worker. A push to `main` in
`ItsAdventureTime/whoisjk-me` runs the managed build and deploy process; no
local Wrangler login, Docker image build, or VPS deployment is required.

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

The site needs none. The contact form was removed on 2026-12-26, so these
leftovers in the dashboard are safe to delete:

- `TURNSTILE_SITE_KEY`, under both **Variables and Secrets** and **Builds**
- `TURNSTILE_SECRET` or `TURNSTILE_SECRET_KEY`
- `CONTACT_FROM` and `CONTACT_TO`
- the Turnstile widget for `whoisjk.me`
- the Email Service sending domain, if nothing else uses it

## Custom domain

After the Worker exists, attach the production domain in Workers & Pages →
`whoisjk-me` → **Settings** → **Domains & Routes** → **Add** → **Custom
Domain**. Enter `whoisjk.me` and confirm the DNS record and certificate are
created by Cloudflare. Remove any obsolete Pages custom-domain attachment
before adding the Worker custom domain if Cloudflare reports a conflict.

## Normal release

Run the deterministic local gate before publishing a release:

```bash
jk-sbx-project implement './scripts/sandbox-node.sh --with-pnpm pnpm run check'
jk-sbx-project implement './scripts/sandbox-node.sh --with-pnpm pnpm test'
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
`https://whoisjk.me/credits/` too.

The build converts 58 photographs to AVIF and WebP. Without a cache that takes
a few minutes, and Workers Builds stops a build after 20 minutes. With a warm
cache it takes seconds.

Do not run `wrangler deploy` locally as part of the normal release path. The
`cf:deploy` script remains available for intentional manual diagnostics, but
Workers Builds is the supported production deployment mechanism.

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
- [Workers GitHub integration](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/)
- [Workers Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
