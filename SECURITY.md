# Security and privacy

Reviewed 2026-12-26. This covers the public page and releases.

## What must never be published

- Juan Karlo's age or birth year. November 21, Scorpio, and Dragon are fine.
- A city or street. Use "Philippines".
- An email address or a `mailto:` link.
- Health or family-care details, and unverified credentials.
- Passwords, tokens, private keys, or private network details.

The social handle is public, but the page shows only the name and logo of each network. A test checks that the handle appears in link addresses and nowhere in the text.

## Privacy scan

Run this over the source and the built site before a commit. Both commands should print nothing.

```bash
rg -n -i 'mailto:|[[:alnum:]._%+-]+@[[:alnum:].-]+\.[[:alpha:]]{2,}' src app public astro.config.mjs package.json
```

```bash
rg -n -i 'mailto:|[[:alnum:]._%+-]+@[[:alnum:].-]+\.[[:alpha:]]{2,}' dist/client
```

A clean scan catches email-shaped text only. Read new copy yourself for everything else on the list. Package names with a version, such as `pnpm@11`, do not match because the pattern needs a letter ending.

## What the site collects

Nothing. The site has no form, endpoint, cookie, or analytics, and the Worker has no mail, storage, or rate-limit binding. The only way to reach Juan Karlo from the page is through five links to social profiles.

Trailers are the one exception to a page that talks to nobody else. Each trailer button is a plain YouTube link until a visitor presses it. Then `src/scripts/player.ts` opens a player from `www.youtube-nocookie.com`, and YouTube learns that visitor's IP address and that they came from this site. Closing the player removes it.

## Browser protections

`src/middleware.ts` sets the headers for the Worker, and `public/_headers` sets the same ones for static files. Change them together. A test compares them.

The Content Security Policy allows scripts, styles, fonts, and images from this site only. It allows frames from `https://www.youtube-nocookie.com` and nowhere else, for the trailers. It blocks inline scripts and styles, `data:` fonts, form submissions, and outgoing requests. The policy is written in three files: the two above and `deploy/Caddyfile.example`. Two build settings in `astro.config.mjs` exist for that reason: stylesheets are never inlined, and neither are small fonts.

## Photographs

The photographs are resized copies without camera data or location tags. A license plate in the Lada photo is blurred. Check every new photograph for both before it goes in.

## Secrets

The site needs no secrets or variables. Never put a credential in Git, in `wrangler.jsonc`, or in a build log.

`.gitignore` keeps out `.env*`, `.dev.vars*`, key files, the old server details, logs, and the working folders of local tools. It only helps with files Git does not track yet, so read `git status` before each commit.

If a real credential reaches Git, revoke it first. Deleting the file does not remove it from the history. Rewriting history needs Juan Karlo's approval, because it affects every copy of the repository.

## References

- [Local secrets in Cloudflare Workers](https://developers.cloudflare.com/workers/local-development/environment-variables/)
- [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)
- [GitHub push protection](https://docs.github.com/en/code-security/concepts/secret-security/push-protection)
- [Removing sensitive data from a repository](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
