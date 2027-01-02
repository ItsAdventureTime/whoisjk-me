# Security and privacy

Reviewed December 27, 2026.

## Report a problem

If you find a security problem on [whoisjk.me](https://whoisjk.me) or in this code, please don't open a public issue. Use the [private report form](https://github.com/ItsAdventureTime/whoisjk-me/security/advisories/new) on GitHub. Say where the problem is, how to repeat it, and what someone could do with it. Only you and Juan Karlo can read the report.

The form needs a GitHub account. Without one, send Juan Karlo a message through one of the [social profiles on the site](https://whoisjk.me/#find-me).

Only the version that is live now gets fixes. The site has no accounts, forms, or database, so the most useful reports are about the security headers, the build, a vulnerable dependency, or private information that got published by mistake.

The rest of this page is for anyone who changes the site.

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

A clean scan catches email-shaped text only. Read new copy yourself for everything else on the list. The tests also look for each line of `private-words.txt`, a file Git ignores, on the page and in the files of this repository. That file exists only on Juan Karlo's machine, so the check on GitHub can't do this part. Run the tests before you push. Keep private words there and never in a test or a document, because this repository is public. Package names with a version, such as `pnpm@11`, do not match because the pattern needs a letter ending.

## What the site collects

The site itself collects nothing. It has no form, endpoint, or cookie, and the Worker has no mail, storage, or rate-limit binding. The only way to reach Juan Karlo from the page is through five links to social profiles.

Cloudflare Web Analytics counts page views and measures how fast the page loads. Cloudflare adds its script to the HTML on the way to the visitor, so the script isn't in this repository. According to [Cloudflare](https://developers.cloudflare.com/web-analytics/about/), it doesn't collect or use visitors' personal data. The closing credits on the page tell visitors about it.

Every other file the page loads comes from this site.

## Browser protections

`src/middleware.ts` sets the headers for the Worker, and `public/_headers` sets the same ones for static files. Change them together. A test compares them.

The Content Security Policy allows scripts, styles, fonts, and images from this site only. It has one exception, the analytics script from `static.cloudflareinsights.com`. That script reports to `/cdn-cgi/rum` on this site, so `connect-src` is `'self'`. The policy blocks frames, inline scripts and styles, `data:` fonts, form submissions, and requests to any other site. Two build settings in `astro.config.mjs` exist for that reason: stylesheets are never inlined, and neither are small fonts.

## Photographs

The photographs are resized copies without camera data or location tags. License plates are blurred, and so are the street names, route signs, and other place names in the four photographs of Philippine streets, because the site names no city. Their credits link by page number for the same reason. Check every new photograph for all of this before it goes in.

## Secrets

The site needs no secrets or variables. Never put a credential in Git, in `wrangler.jsonc`, or in a build log.

`.gitignore` keeps out `.env*`, `.dev.vars*`, key and login files, logs, database exports, archives, Git bundles, original phone photos, everything AI tools and their skills write into the project, and every folder whose name starts with `obsolete-for-deletion`, where retired files wait. It only helps with files Git does not track yet, so read `git status` before each commit.

If a real credential reaches Git, revoke it first. Deleting the file does not remove it from the history. Rewriting history needs Juan Karlo's approval, because it affects every copy of the repository.

## References

- [Local secrets in Cloudflare Workers](https://developers.cloudflare.com/workers/local-development/environment-variables/)
- [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)
- [GitHub push protection](https://docs.github.com/en/code-security/concepts/secret-security/push-protection)
- [Removing sensitive data from a repository](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
