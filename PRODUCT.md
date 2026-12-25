# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Working assumption, not yet confirmed by JK: people who already have a reason to look him up: a new acquaintance, a learner, someone from church, a friend of a friend, a person who found the name elsewhere and wants to know who is behind it. They arrive with a few minutes, often on a phone, and want a sense of the person: what he believes, what he enjoys, and how he thinks.

## Product Purpose

whoisjk.me introduces Juan Karlo ("JK") de Guzman as a whole person. It covers his Christian faith, teaching English online, curiosity about systems and Linux, a change of technology, CliftonStrengths, reading, favorite stories, childhood arcade games, and the way he learns.

It works when a visitor leaves able to describe JK in their own words, and when someone who wants to talk can send a message easily.

## Positioning

A personal field guide. The professional portfolio lives at onekarlo.com. This site must never become a résumé, a pitch, a freelance landing page, or an engineering portfolio.

## Operating Context

- One prerendered `en-US` page plus `POST /api/contact`.
- Astro on Cloudflare Workers. A push to `main` deploys to production through Workers Builds.
- Visitors read top to bottom or jump to one subject from the navigation.

## Capabilities and Constraints

- A strict Content Security Policy: same-origin scripts, styles, and fonts, plus Cloudflare Turnstile.
- No database, analytics, trackers, or remote fonts.
- The contact form requires a name, a country or territory, a message, and the Turnstile check. Email and mobile are optional.
- Never publish: age or birth year, a city or street, any email address or `mailto:` link, health or family-care details, unverified credentials.
- Allowed: Philippines, November 21, Scorpio, Dragon.

## Brand Commitments

- Name: JK, or Juan Karlo de Guzman in full.
- Voice: first person, American English, short sentences, concrete details. No em or en dashes in public copy. No résumé or sales language.
- JK is drawn to modern, rounded typography and careful spacing. The type should agree with that.
- Binding references from JK: Battle City, Pac-Man, and Galaga, which he played as a child, on a site that also carries his faith journey from Roman Catholicism, to evangelical born-again Christianity, to Reformed theology and Calvinist soteriology.

## Evidence on Hand

- Faith: raised Catholic; evangelical born-again Christian in 2016; deeper into theology around 2020; Reformed and Calvinist by 2022 to 2023.
- Teaching: English online since 2019, practical and conversational, with attention to pronunciation, clear writing, and confidence.
- Early computing: Windows 95, the Registry, batch files, hardware, then PHP, HTML, and MySQL.
- Technology: Apple from 2013; Nothing Phone (3) and CMF Buds Pro 2 from May 2026; Mac mini today; CachyOS and Fedora Kinoite with KDE next; Podman and Termius.
- CliftonStrengths: Maximizer, Connectedness, Input, Belief, Individualization.
- Details: left-handed; black 0.4 or 0.5 mm gel pen; Kindle Oasis and a paper pad; an only child who needs quiet after company; English, Filipino, and Taglish.
- Stories: Interstellar, Dark, Touch, Inception, Angels & Demons.
- Absent, never to be invented: photographs, testimonials, scripture JK has not named, reasons for his changes of conviction, and childhood memories beyond the three games.

## Product Principles

1. Show the person before the interests.
2. Give faith the room it has in his life, and state it plainly.
3. Play belongs here, and it never makes the faith story a joke or a game to win.
4. Say only what JK has said.
5. Reading comes first. Any game or motion is optional and never blocks the words.

## Accessibility & Inclusion

WCAG 2.2 AA. Keyboard access throughout, visible focus, reduced-motion support, reflow at 320 CSS pixels, and touch targets of at least 44 pixels on primary controls.
