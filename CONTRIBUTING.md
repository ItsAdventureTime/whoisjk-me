# Contributing

Thanks for taking a look. whoisjk.me is a personal website, so some parts are open to help and others aren't.

## What helps

- A bug, such as a broken layout, a button that does nothing, or a page that runs slowly on your device
- Anything that makes the site hard to use with a keyboard, a screen reader, or reduced motion
- A wrong fact about a game, show, film, or verse
- A photograph, logo, or typeface with a missing or wrong credit

The words, the faith story, the choice of titles, and the design stay with Juan Karlo. Pull requests that change them will be closed.

## Report a problem

[Open an issue](https://github.com/ItsAdventureTime/whoisjk-me/issues/new/choose) and pick a form. Say which channel you were on, which device and browser you used, and what you expected to see. Leave out personal details, because issues are public.

For a security problem, follow [SECURITY.md](SECURITY.md) instead.

## Send a fix

For anything larger than a typo, open an issue first, so you don't spend an evening on something that can't be merged.

1. Fork the repository and make a branch.
2. Set it up as the [README](README.md#run-it-on-your-computer) describes.
3. Keep the change small. Read [DESIGN.md](DESIGN.md) before you touch styles or motion.
4. Run `pnpm check` and `pnpm test`. Both have to pass.
5. For a visual change, look at the page on a phone and a desktop, with the pause button pressed, and with reduced motion turned on.
6. Open a pull request that says what a visitor will notice.

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/), for example `fix: keep the remote clear of the keyboard`. Keep the title under 60 characters, in words a visitor would understand.

By sending code, you agree that it is published under the [MIT License](LICENSE). A new picture needs an open license and a full entry in `credits.json`.

Please also read the [Code of Conduct](CODE_OF_CONDUCT.md).
