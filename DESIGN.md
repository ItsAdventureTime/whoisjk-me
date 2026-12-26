---
name: whoisjk.me
description: One family TV with thirty-four channels, where every part of Juan Karlo's life gets its own picture and the set around it stays the same.
colors:
  screen: "#05060f"
  phosphor: "#7dff8a"
  white: "#ffffff"
  set-line: "#3b3f55"
  set-hover: "#23263a"
  set-hint: "#d5d8e8"
  set-disabled: "#5b5f78"
  game-gold: "#fcd116"
  a-red: "#d42620"
  pointer-red: "#e4322b"
typography:
  game-title:
    fontFamily: "Jersey, monospace"
    fontSize: "4.25rem"
    fontWeight: 400
    lineHeight: 1
  guide-title:
    fontFamily: "Press Start, monospace"
    fontSize: "clamp(0.95rem, 2.4vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.4
  guide-group:
    fontFamily: "Atkinson, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Atkinson, sans-serif"
    fontSize: "clamp(1.1875rem, min(1.44vw, 2.85svh), 1.875rem)"
    fontWeight: 400
    lineHeight: 1.55
  lead:
    fontFamily: "Atkinson, sans-serif"
    fontSize: "clamp(1.75rem, min(2.7vw, 5.4svh), 3.5rem)"
    fontWeight: 600
    lineHeight: 1.18
  readout:
    fontFamily: "Press Start, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.7
  hint:
    fontFamily: "Atkinson, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.2
rounded:
  set: "6px"
spacing:
  gutter: "clamp(3rem, 5vw, 8rem)"
  gutter-phone: "clamp(1.25rem, 5vw, 5rem)"
components:
  remote:
    backgroundColor: "{colors.screen}"
    textColor: "{colors.phosphor}"
    typography: "{typography.readout}"
    rounded: "{rounded.set}"
  remote-button:
    backgroundColor: "{colors.screen}"
    textColor: "{colors.white}"
    size: "48px"
  remote-button-hover:
    backgroundColor: "{colors.set-hover}"
  remote-button-active:
    backgroundColor: "{colors.phosphor}"
    textColor: "{colors.screen}"
  remote-button-disabled:
    textColor: "{colors.set-disabled}"
  guide-link:
    textColor: "{colors.white}"
    typography: "{typography.body}"
    padding: "0.5rem"
    height: "44px"
  guide-link-hover:
    backgroundColor: "{colors.set-hover}"
  guide-link-current:
    backgroundColor: "{colors.phosphor}"
    textColor: "{colors.screen}"
  guide-close:
    backgroundColor: "{colors.screen}"
    textColor: "{colors.white}"
    rounded: "{rounded.set}"
    padding: "0 1.25rem"
    height: "48px"
  guide-close-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.screen}"
  a-button:
    backgroundColor: "{colors.a-red}"
    textColor: "{colors.white}"
    size: "64px"
---

# Design System: whoisjk.me

## Overview

**Creative North Star: "One set, thirty-four channels"**

The visitor's screen is the family TV with a Family Computer plugged in. Each part of Juan Karlo's life is a channel with its own ground, lettering, and motion, and it borrows none of them from the channel beside it. Its picture fills the window on a phone and on a desktop, so each channel reads as a place the visitor has walked into.

The set is the constant. It is a dark plate with green tile lettering that names the channel, a remote, a guide, and a cut where the picture collapses to a line. The set looks the same over a daylit church and over a red stage curtain, so a visitor always knows how to leave.

There is no shared card, section header, or page accent. A new channel starts from its subject. Consistency comes from the set, the text face, and the rules below.

**Key Characteristics:**

- 34 channels on one page, in a fixed running order
- Pictures from edge to edge at every size, with large text on them along one side
- One line per channel that holds the point, for people who scan
- One remote and one guide, unchanged on every channel
- Real photographs on every channel but the first, which is a pixel canvas
- The title's own logo where an openly licensed file exists, and a close typeface where it doesn't
- Motion tied to scroll position, with a small number of loops that can be paused

### What the set owns and what a channel owns

| The set, the same everywhere | The channel, its own every time |
| --- | --- |
| The remote and its place on screen | Ground color and every other color inside it |
| Press Start lettering in phosphor green on the readout and in the guide | Title face, size, and position |
| The guide dialog | Grid, containers, and photographs |
| The tube cut | Signature motion |
| Atkinson as the default text face | A second text face, when the subject needs one |
| Gutter, twelve columns, focus outline shape, 100svh minimum height | Focus outline color, through `--focus` |
| The lead line and the facts line | The shade under the text, through `--ground` and `--scrim` |

### The channels as built

Colors listed are the main ground. "Scroll" means the motion follows scroll position. "Loop" means it runs on its own and the pause button stops it.

| No. | Channel | Ground | Title | Picture and layout | Signature motion |
| --- | --- | --- | --- | --- | --- |
| 01 | Six games | `#05060f` | Jersey, white and gold | Pixel canvas with a gold WELCOME sign, then the full name, the A button, and a cartridge menu | Loop: six games play at once and answer the A button. The tank lights up blocks of the sign |
| 02 | Hello | `#140b08` | Atkinson 800 | A Philippine beach at sunset, the name across the bottom left, facts on the right | Scroll: the picture opens from TV size to full frame |
| 03 | Faith | `#eef0ec` | Fell, Petit, Franklin, Marcellus | A plain church with a timeline, four stops in four places, an engraving of the Synod of Dort, TULIP in a tulip field | Scroll: one line runs through the years, each stop slides over the last, five letters grow |
| 04 | Connecting dots | `#000000` | Hanken 600 | A keynote, the night sky pinned from edge to edge, one closing line | Scroll: one line joins six dots |
| 05 | Teaching | `#02283c` | Andika | A studio microphone beside one very large word | Scroll: syllables light in turn. Loop: the sound bars move |
| 06 | Computers | `#17181b` | Jersey | A Windows 95 PC at full height, then ports behind three columns: then, now, next | Scroll: the camera slides along the ports |
| 07 | Small things | `#f4f1ea` | Shantell 700 | A left hand writing at full height, then a Kindle in the sun | Scroll: the pen moves and the underlines are written |
| 08 | All twelve shows | `#120d0a` | Franklin 900 | A room of old sets, then a wall of monitors from edge to edge | Scroll: the monitors switch on |
| 09 | Stranger Things | `#05070c` | Logo, whole, with a red glow | Foggy woods with colored Christmas lights | Scroll: the lights blink in turn, and the woods flip upside down |
| 10 | Dark | `#050605` | Logo | One cave photo, mirrored down the middle | Scroll: the halves fold together |
| 11 | Avatar | `#f0e6cf` | Logo | Water, earth, fire, and air side by side above a strip of parchment | Scroll: the four strips slide in from above and below |
| 12 | Designated Survivor | `#0d0e10` | Logo | The empty Oval Office behind the story | Scroll: the lights come on |
| 13 | House of Cards | `#0b0d14` | Logo | The Capitol on the left, the text on the right | Scroll: dusk turns to night while the text waits |
| 14 | The Newsroom | `#0a1c2e` | Raleway 300, uppercase | A television control room, thin white capitals, a lower third, a ticker | Loop: the ticker crawls. Scroll: the title comes into focus like a camera |
| 15 | The Morning Show | `#ffc93c` | Logo | Yellow on the left, Manhattan at sunrise on the right | Scroll: the picture opens through a field of dots |
| 16 | Silicon Valley | `#0d2415` | Logo | Apple Park from the air, with the red letters standing on it | Scroll: the camera pulls out |
| 17 | The Wonder Years | `#1a100b` | Logo | A home-movie strip as tall as the window | Scroll: the film is pulled through |
| 18 | Pete & Pete | `#3e5636` | Logo | An ice cream truck on a quiet street, a shirt label, one big note and one little | Scroll: the truck rolls by and the little note drops in |
| 19 | All That | `#2a0204` | Luckiest, red on a yellow oval | A red stage curtain, a burger from the sketch, two stickers | Scroll: the logo bursts in and the burger bounces up |
| 20 | Beavis and Butt-Head | `#0a0a0a` | Logo | A real old TV at full height with the logo on its screen | Loop: the tube light changes in steps |
| 21 | All twelve films | `#0a0304` | Rokkitt 800 | The program on a cinema screen that fills the window, behind two rows of red seats | Scroll: the projection widens and the seats rise |
| 22 | Pirates of Silicon Valley | `#0b0b0c` | Racing, white and slanted | A torn flag from edge to edge, then an Apple II and an Altair, half a window each | Scroll: the title races in and the flag swings |
| 23 | The Steve Jobs films | `#ffffff` | Logos and Hanken 600 | Macintosh, NeXT, and iMac, one per screen | Scroll: each machine makes its own entrance |
| 24 | Antitrust | `#04101f` | Michroma, white and orange | A wall of six camera feeds | Scroll: the feeds switch on and the title types itself |
| 25 | BlackBerry | `#d9d8d6` | Logo | A Curve as tall as the window, beside the text | Scroll: it buzzes. Loop: the red light blinks |
| 26 | Tschick | `#8cc6e2` | Yellowtail, white | A Brandenburg road, a crossed-out Berlin sign, a Lada on a print | Scroll: the title is brushed on, the road runs on, the car drives in |
| 27 | Stand by Me | `#16243f` | Podkova 800, uppercase | A wooden railroad bridge into the forest at dusk | Scroll: you walk out onto the trestle while the text waits |
| 28 | Crater | `#06080b` | Montserrat 500, spaced capitals | Words in the black sky, Earth in a ring of blue light, a lunar rover, and the title along the ground | Scroll: Earth rises |
| 29 | The Goldfinch | `#0f0c09` | Rock Salt, ochre | A dark gallery with the painting at full height | Scroll: one light finds the bird, the title is brushed on |
| 30 | Harry Potter | `#0d0a08` | Logo, in parchment gold | The Glenfinnan steam train, then a dining hall under candles | Scroll: the train moves on, the candles float |
| 31 | Jack | `#13251a` | Logo | A treehouse on the left, a growth chart on the right edge, and the words beside its top mark | Scroll: one mark outgrows the others |
| 32 | Peter Pan | `#05060c` | Marcellus, gold | Words among the clouds, London at dusk, and the title across the river | Scroll: the city drops away as you climb |
| 33 | Angels & Demons | `#0d1312` | Cormorant 600, red ampersand | Saint Peter's Square from the dome, a stone angel beside the text | Scroll: the title turns over like an ambigram, the square turns |
| 34 | Connect with me | `#170d0a` | Atkinson 800 | A leaning palm after sunset, five network buttons | Scroll: the picture settles |

The page at `/credits/` is not a channel. It is a plain dark page with one list for photographs and one for logos, and each entry names the author, the license, the source, and the edits.

## Colors

The set uses few colors. The channels use many, and those stay inside their own section.

### Primary

- **Phosphor** (`#7dff8a`): the readout, the guide title and its numbers, the current guide item, the pressed remote button, text selection, and the default focus outline.

### Secondary

- **Game Gold** (`#fcd116`): the title and menu hover on channel 01.
- **A Red** (`#d42620`): the A button on channel 01.
- **Pointer Red** (`#e4322b`): the menu pointer beside it. It never carries text.

### Neutral

- **Screen** (`#05060f`): the set's plate, the guide, the page behind every channel, and the ground of channel 01.
- **White** (`#ffffff`): remote icons and default text.
- **Set Line** (`#3b3f55`): the border and dividers of the remote, and rules in the guide.
- **Set Hover** (`#23263a`): hover on remote buttons and guide links.
- **Set Hint** (`#d5d8e8`): the small line under the readout.
- **Set Disabled** (`#5b5f78`): the arrow at either end of the running order.

### Named Rules

**The Flood Rule.** A channel fills the window with its own picture and ground. It is not a tinted strip on a neutral page, and never a small picture in the middle of one.

**The No Sharing Rule.** Neighboring channels never share a ground or a title face. Channel colors stay as literals in that channel's CSS and do not become global tokens.

**The Readable Ground Rule.** Body text meets 4.5:1 against what is behind it, and large text meets 3:1. Text on a photograph lies on the channel's shade, a gradient mixed from `--ground` that is almost solid under the words and clear over the subject. Measure it against the pixels of the photograph, at both ends of the scroll and at every window size, because the picture moves under the text.

## Typography

**Set Font:** Press Start (with monospace)
**Text Font:** Atkinson (with sans-serif)

The site ships 22 self-hosted font files. Atkinson Hyperlegible Next sets most running text and is the only preloaded face. Press Start is the voice of the set and of the small labels on channel 01. The other 20 belong to channels, and most weigh under 4 KB.

### Hierarchy

- **Channel title** (face and size per channel, a `clamp()` that follows both the width and the height of the window, from about 2.75rem on phones to between 5rem and 16rem on desktops. The five letters on 03 go higher): the largest type on its channel. Channel 01 has the only `h1`. The other channels about Juan Karlo and the two listings use `h2`. Each show and film uses `h3`.
- **Game title** (Jersey 400, 1): "Hi, I'm Juan Karlo de Guzman" on channel 01. The name is white on black, on one line on desktops. Press Start was dropped here because the name was hard to read in it.
- **Lead** (600, `--lead`, 1.18. From 1.375rem on phones to 3.5rem on a large monitor): the first line of a story. It says what the title is about, or the one thing to take away.
- **Body** (400, `--body`, 1.55): running text. It is 1.125rem on phones. On desktops it grows from 1.1875rem to 1.875rem, with the width and the height of the window.
- **Guide title** (400, `clamp(0.95rem, 2.4vw, 1.5rem)`, 1.4): tile lettering at the top of the guide.
- **Guide group** (700, 1.25rem, 1.3): the label over each list in the guide.
- **Readout** (400, 0.6875rem, 1.7): the channel number and name on the remote, 0.625rem on phones. This size is for the remote alone.
- **Hint** (400, 0.8125rem, 1.2): "Open the guide" under the readout.

The root size is the browser's own at every width. A desktop is read from farther away than a phone, so its text is larger. The height of the window is part of each `clamp()`, which keeps a channel inside a short laptop screen.

### Body text

Paragraphs stop at 62ch, and the columns usually stop them sooner. Copy is set left.

A channel may set running text in its own face when the subject calls for it. Hanken does this on 04 and 23. Those faces keep basic Latin in their files. A decorative title face never sets a paragraph.

### Writing for people who scan

Most visitors read a fifth of a page. So the lead line comes first and holds the point, a paragraph has at most three or four short sentences, and each paragraph has one idea: first the title, then Juan Karlo. The facts line under it gives the network or the years. Keep that order on a new channel.

### Named Rules

**The Real Lettering Rule.** A title uses its own logo when an openly licensed file exists. If not, it uses the open face closest to the lettering on its poster or title card, in that title's own colors. Look at the real poster before choosing. A face that only suits the mood is wrong.

**The Cut Letters Rule.** A face that sets only a title is cut to the letters of that title. Change the title, and its row in `scripts/fetch-fonts.py` has to change too.

**The Reuse Rule.** Two channels may use the same face when they are far apart and it does a different job. Atkinson, Hanken, Fell, Jersey, Franklin, and Marcellus do this today.

## Layout

Every channel is at least 100svh tall. It may grow taller when its text needs the room.

**The World Rule.** Most channels are a `.world`: a `.scene` whose photograph fills the window and stays put, and `.words` in the same grid cell, on top of it. The picture runs to all four edges at every size. Nothing important sits as a small block in the center.

On a desktop `.words` is a grid of twelve columns with a gutter of `clamp(3rem, 5vw, 8rem)`. The title takes the top left and the text the bottom left, and the subject of the photograph keeps the right. `.right` mirrors that. A channel can set its own places: 10, 16, 24, and the second half of 30 lay the text in three columns along the bottom, and 02 puts the facts on the right. On 28 and 32 the words are up in the sky and the title fills the ground, and on 31 the words sit beside the growth chart.

On a phone the title starts at `--drop`, low enough that the picture is seen first. The words then scroll up over the picture on their own shade. Three channels turn that around: 21, 28, and 32 start with the title and end on the picture or the rest of the story.

`.hold` makes a channel 170svh tall on desktops and keeps the words still while the picture changes. Channels 09, 13, 27, and 32 use it. It switches off in windows less than 38rem high.

Some channels split the window in two halves that both reach the edges: 06, 07, 15, 23, 25, 29, and the camps on 22. Those have no `.scene`.

The main breakpoint is 60rem. At 40rem and below, photographs switch to a portrait crop, and the remote stretches across the bottom of the screen. The guide changes from one column to three at 56rem.

The remote is fixed at the bottom right and covers whatever is behind it, so text on the right ends above it. Check the last line of text at 320px wide.

### The faith timeline

Channel 03 is the longest channel and gets the most care. It opens on a plain church with four years on one line, and each year links to its stop. A stop is a full window with its own photograph, light, and lettering: a golden altar and script for the Catholic childhood, raised hands and heavy grotesque letters for 2016, old books and Fell for the years around 2020, and the stone Calvin in Geneva with carved capitals for 2022 to 2023. The line runs through all of them, and each stop slides over the one before. On a desktop a stop holds still for 60svh of scrolling first, so there is time to read it. On phones, and in windows less than 38rem high, the stops scroll normally.

After the stops come the Synod of Dort, the five points as letters standing in a field of tulips, and "Soli Deo gloria". The years and the order come from PRODUCT.md. Do not add an event, a reason, or a verse that Juan Karlo has not named.

### Adding a channel

1. Look at the channel before it and the one after it, in the table and on screen. Compare where the title sits, where the subject of the photograph sits, and how the text is held. If all three match a neighbor, change the layout first. Channels 12 and 13 both show a government building, but one is a room with the text on the left and the other is an exterior that turns to night with the text on the right.
2. Add an entry to `src/lib/channels.ts`. Its number, guide link, and listing row come from its place in that list. Give it a `short` name if the full one is too long for the readout on a phone.
3. Wrap the markup in `<Channel id="...">`, and give the heading the id `...-title`, because the section is labeled by it. Add the class `world`, a `.scene`, and a `.words`, and end the text with `<More id="..." />` for the facts line.
4. Look for an openly licensed logo and add it to `src/logos/` with its credit. Without one, follow the Real Lettering Rule, and check that no neighbor uses the same face. Add its row to `FACES` in `scripts/fetch-fonts.py` and its `@font-face` rule to `app/globals.css`.
5. Write the CSS in the stylesheet for its group. Set `--ground`, move the shade with `--scrim` if the subject is not on the right, and set `--focus` when phosphor would be hard to see.
6. Lay out the finished picture first and add motion afterward. Add any loop to the `.still` selector in `app/globals.css`.
7. When the count of shows or films changes, update the copy that says "twelve" and the grids that assume it. `.monitors` on 08 is a grid of four by three on desktops, and `.program` on 21 splits into three columns. The last section of the guide is placed with a fixed negative margin.

## Elevation & Depth

There are no drop shadows. The set is flat and separated by a 2px line. Depth inside a channel comes from the photographs and from light. The screen on 21 glows into the room, the phone light on 25 glows red, and one lamp finds the painting on 29. Those glows are `box-shadow` or a mask, and none of them lifts a card off the page.

The remote sits above the channels at `z-index: 10`. The guide is a modal `dialog` over a backdrop of `rgb(5 6 15 / 0.7)`.

## Shapes

The set uses a 6px radius on the remote and on the guide's close button. Everything inside the remote is square and divided by 2px lines.

Channels take their corners from the object they show. The town sign on 26 has the rounded corners of a real one. The stickers on 19 are soft. Photographs run to the edge and have square corners, except the prints, notes, and film frames that are objects themselves. The network buttons on 34 have 12px corners.

### Photographs

`Photo.astro` prints every photograph as AVIF in up to four widths, 640 to 2400 pixels, and one WebP file for browsers without AVIF. The AVIF quality is 46. Pass a lower `quality` for stars, leaves, or engraved lines, which weigh the most and hide compression well: the night sky on 04 is at 36 and the engraving on 03 is at 34. The source files are cut from the originals at up to 2560 pixels wide. Set `sizes` to the width the photo takes up, or the browser fetches a file that is too small and the picture looks soft. Count the zoom in: a photo that a motion scales by 1.2 needs a file 1.2 times as wide. A wide photo that fills a phone screen takes the `tall` prop. Phones then get the middle of it, cropped three by four, so the picture stays sharp. When the subject sits off center, use `tall="left"` or `tall="right"`, and move `object-position` in the 40rem block of the stylesheet.

**The Real Photograph Rule.** Every channel after the first uses real photographs of real places and things. The picture is taken from the world of the title: a cave for Dark, a trestle for Stand by Me. It is never a still, a poster, or character art.

**The Say What It Is Rule.** The photograph has to match the words beside it. A Windows 95 paragraph needs a machine that runs Windows 95, and the picture for a show has to come from that show's world: Christmas lights for Stranger Things, an ice cream truck for Pete & Pete, a control room for The Newsroom. Look at the official poster and opening titles before choosing. Alt text names the real place or object, not the fictional one.

**The Credit Rule.** Every photograph and logo has an entry in its `credits.json`, and a test fails without one. Edits beyond resizing are listed there.

### Logos

`Logo.astro` prints a title logo from `src/logos/`. A logo is used only when an openly licensed or public domain file exists. It may be recolored in one flat color, or lose its background, so it can be read on the photograph. It is never redrawn. Channel 34 carries the copyright and trademark notice and links to the credits.

The 01 sprites are character grids in `src/lib/sprites.ts`, painted at a whole-number scale so every pixel is the same size. They are original drawings of the six games.

## Components

### Remote

Black, plain, and always in the same place. It holds previous, readout, next, and pause. Buttons are at least 48px square with white 18px line icons.

- Hover: `#23263a`.
- Pressed: phosphor fill with a dark icon.
- Disabled: `#5b5f78` icon on the first or last channel.
- Focus: 3px phosphor outline, 3px away.
- Readout: channel number and name in tile lettering, cut with an ellipsis when too long. The button opens the guide.
- Pause: carries `aria-pressed` and swaps its pause icon for a play icon.

### Guide

A dialog on the right, up to 72rem wide and the full height of the screen. Links are at least 44px tall and carry the channel number in phosphor. The current channel is filled with phosphor. It closes from its button, the Escape key, a click on the backdrop, or a chosen link.

### Tube cut

The old picture collapses to a line in 0.16s and the new one opens from it in 0.26s. It is a view transition, 0.42s in all. The remote stays out of the animation, so its name flips at once. A press within 600ms of the last one jumps with no cut, which prevents a string of flashes.

### A button and cartridge menu

Channel 01 only. The A button is a 64px red circle with a 4px `#7c1210` border. It shrinks to 0.9 when pressed. The white letter measures 5.13:1 on the red. One press reaches all six games. The menu beside it is a numbered list in tile lettering, with a red pointer on hover and focus. The WELCOME sign is drawn in blocks three pixels wide on a phone and four on a desktop, and it never loses one.

### Listings and program

Channel 08 is a wall of monitors, one per show. Channel 21 is a cream cinema screen from edge to edge, and its rows turn red on hover. The seats below it are a photograph with a soft mask, `app/seats-mask.webp`, traced along their tops, so they stand in front of the screen. Replace the photograph and the mask together. Both are plain links to channels, and they look different on purpose.

### Network buttons

Channel 34 only. Five black tiles, each with the whole mark at 3.5rem on phones and 4.5rem on desktops, and the network's name under it. The marks follow each company's brand guide: Facebook's white f in a blue circle, Instagram's glyph in its own gradient, Telegram's white plane on its blue gradient, and X and Threads in white. Nothing recolors, outlines, or crowds them, and at least half a mark of space separates the mark from the name. The outlines come from Simple Icons. They stand in one row on a desktop, and in rows of three and two on a phone. The handle is never written on the page. The fine print below them holds the copyright notice.

## Motion

Most signature motions use scroll-driven animation, so the visitor moves the picture by reading. Entrances ease with `--out` (`cubic-bezier(0.16, 1, 0.3, 1)`). Motion that tracks the scroll evenly uses `--even`, which is `linear`.

A motion comes from its title: the film is pulled through the gate on 17, the camera racks focus on 14, the letters are typed on 24 and brushed on 26. If the same move would suit any other channel, look for a better one.

Loops run only on the channel being watched, which carries the class `on`. The canvas on 01 watches its own visibility and draws about 30 frames a second.

The pause button puts `.still` on the root element. That pauses each CSS loop (the sound bars on 05, the ticker on 14, the tube on 20, and the light on 25), stops the canvas, and turns off the tube cut. Scroll-driven motion continues, because pausing it would leave a picture half finished.

With `prefers-reduced-motion: reduce`, loops and scroll animations are never applied. Pictures show their finished state and channels change with a plain jump. On 01 the A button still works, and each press shows its result as a still picture.

### Named Rules

**The Landing Rule.** The remote and the guide drop a visitor at the top of a channel. At that point the title is already readable and clear of the remote, so an entrance ends by `entry 100%`. Motion after that point belongs to the picture, never to the title or the text.

**The Finished Picture Rule.** The CSS outside the motion query shows the finished state. Keyframes say where a thing comes from. A browser without scroll timelines then shows a complete picture.

**The Loop Register Rule.** A new CSS loop is added to the `.still` selector in the same change. Otherwise the pause button misses it.

## Technical Notes

- Write easing as `var(--even)` or `var(--typed)` in any `animation` shorthand that uses a timeline. With a literal `linear` or `steps()`, the CSS minifier folds `animation-timeline` into the shorthand, and browsers reject the result.
- Set `animation-timeline` after the `animation` shorthand, because the shorthand resets it.
- Channels use `overflow: clip`. With `overflow: hidden` the channel becomes a scroll container, and view timelines inside it follow the channel in place of the page.
- Every `.world` carries the timeline `--world`. Things in its scene are sticky, so `view()` on them would never move. Refer to `--world` from them.
- Channels after the first have `content-visibility: auto`, which keeps the first load small. Their heights are guesses until they are drawn, so a jump past the next channel puts `measured` on the root element. That lifts the rule, and the jump lands exactly. Its typefaces then load and can shift the page, so `land()` in `remote.ts` lands once more when they are ready.
- During a tube cut the old channel stays up for at most 250ms while the new photograph decodes. The neighbors of the current channel load early.
- Put `mix-blend-mode` on the element that is animated or positioned. On a child, it blends inside that element's own layer and shows a black box.
- Class names are global across `me.css`, `shows.css`, and `films.css`. Search all three files, plus `globals.css`, before adding a name. The same goes for keyframes, timeline names, and SVG ids.
- The Content Security Policy blocks inline styles, remote fonts, and `data:` fonts. It allows no outside address, not even a frame. `assetsInlineLimit: 0` in `astro.config.mjs` keeps small fonts as files. Pass per-item values with classes, as `.turn-3` and `.at-2` do, and not with a `style` attribute.

## Do's and Don'ts

### Do:

- Do flood the screen with one committed ground, or with a split that is the idea of the channel.
- Do check every change at 1280 by 720, at a normal laptop window of about 1440 by 800, at 1920 by 1080, and on a phone. Both have to be good, and neither is a smaller copy of the other.
- Do let the photograph fill the window, and put large text on its quiet side.
- Do keep the remote, tile lettering, and tube cut the same on every channel.
- Do give the context of a show or film before Juan Karlo's connection to it.
- Do leave `alt` empty on a photograph that only sets the mood, and describe one that carries meaning.
- Do keep primary controls at 44px or more.
- Do keep the faith channel reverent. It is never styled as a game or a joke.

### Don't:

- Don't repeat a neighbor's skeleton with new colors.
- Don't put one retro skin over the whole site. Tile lettering belongs to the set and to channel 01.
- Don't use stills, posters, copied clips, or character art from any title. A copyright notice doesn't make that allowed. They are a reference only.
- Don't embed or link trailers.
- Don't cut, split, or cover a title. It is whole and readable from the moment a visitor lands.
- Don't write the social handle on the page.
- Don't edit the face, body, or actions of a real person in a photograph. Cropping is fine.
- Don't use the readout size for anything a visitor needs to read in a channel.
- Don't add a loop that the pause button cannot stop.
- Don't add a contact form. Channel 34 has social links only.
