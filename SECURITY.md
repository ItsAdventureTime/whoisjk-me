# Security and privacy

Reviewed 2026-12-25. This covers the public page, the contact endpoint, and releases.

## What must never be published

- JK's age or birth year. November 21, Scorpio, and Dragon are fine.
- A city or street. Use "Philippines".
- An email address or a `mailto:` link.
- Health or family-care details, and unverified credentials.
- Passwords, tokens, private keys, or private network details.

The destination inbox is a Worker secret and never reaches the browser.

## Privacy scan

Run this over the source and the built site before a commit. Both commands should print nothing.

```bash
rg -n -i 'mailto:|[[:alnum:]._%+-]+@[[:alnum:].-]+\.[[:alpha:]]{2,}' src app public astro.config.mjs package.json
```

```bash
rg -n -i 'mailto:|[[:alnum:]._%+-]+@[[:alnum:].-]+\.[[:alpha:]]{2,}' dist/client
```

A clean scan catches email-shaped text only. Read new copy yourself for everything else on the list. Package names with a version, such as `pnpm@11`, do not match because the pattern needs a letter ending.

## Contact endpoint

`POST /api/contact` accepts a message only when all of these hold:

- The `Origin` header is exactly `https://whoisjk.me`.
- The visitor's address has sent no more than 5 requests in 60 seconds.
- The body is at most 16,384 bytes.
- Name, country, and message are present, and an email address, if given, is valid.
- The hidden `website` field is empty, and the form took at least 1.2 seconds to fill in.
- Cloudflare's Siteverify accepts the Turnstile token for this hostname and action.

A failed delivery returns a short reference and an error code. The endpoint's own log fields leave out names, messages, and contact details, but they do include the error text from Cloudflare Email Service.

The visitor's email is used as the reply address only when it is valid.

## Browser protections

`src/middleware.ts` sets the headers for the Worker, and `public/_headers` sets the same ones for static files. Change them together.

The Content Security Policy allows scripts from this site and from Cloudflare Turnstile. It blocks inline scripts, so page code must stay in bundled files. Turnstile loads in explicit mode for that reason: `src/scripts/contact-form.ts` adds its script and renders the widget. Fonts and styles come from this site.

## Secrets

| Name | Where | Type |
| --- | --- | --- |
| `TURNSTILE_SITE_KEY` | Worker variables, and again under build variables | Public |
| `CONTACT_FROM` | Worker variables | Plaintext |
| `TURNSTILE_SECRET` | Worker secrets | Encrypted |
| `CONTACT_TO` | Worker secrets | Encrypted |

Enter the values in the Cloudflare Dashboard. Never put them in Git, in `wrangler.jsonc`, or in a build log.

If a real credential reaches Git, revoke it first. Deleting the file does not remove it from the history. Rewriting history needs JK's approval, because it affects every copy of the repository.

## References

- [Turnstile client-side rendering](https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/)
- [Workers secrets](https://developers.cloudflare.com/workers/configuration/secrets/)
- [GitHub push protection](https://docs.github.com/en/code-security/concepts/secret-security/push-protection)
- [Removing sensitive data from a repository](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
