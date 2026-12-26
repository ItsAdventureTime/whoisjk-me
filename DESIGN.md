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
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Atkinson, sans-serif"
    fontSize: "clamp(1.375rem, 2vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.3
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
  gutter: "clamp(1.25rem, 5vw, 5rem)"
  page: "72rem"
  scene: "clamp(20rem, 56svh, 32rem)"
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

The visitor's screen is the family TV with a Family Computer plugged in. Each part of Juan Karlo's life is a channel with its own ground, lettering, and motion, and it borrows none of them from the channel beside it. On a phone its picture fills the screen. On a desktop the ground fills the screen, and the picture sits in a frame on a 72rem page.

The set is the constant. It is a dark plate with green tile lettering that names the channel, a remote, a guide, and a cut where the picture collapses to a line. The set looks the same over a daylit church and over green slime, so a visitor always knows how to leave.

There is no shared card, section header, or page accent. A new channel starts from its subject. Consistency comes from the set, the text face, and the rules below.

**Key Characteristics:**

- 34 channels on one page, in a fixed running order
- Full-screen pictures on phones, framed pictures at a calm size on desktops
- One line per channel that holds the point, for people who scan
- One remote and one guide, unchanged on every channel
- Real photographs on every channel but the first, which is a pixel canvas
- The title's own logo where an openly licensed file exists, and a close typeface where it doesn't
- Motion tied to scroll position, with a small number of loops that can be paused

### What the set owns and what a channel owns

| The set, the same everywhere | The channel, its own every time |
| --- | --- |
| The remote and its place on screen | Ground color and every other color inside the frame |
| Press Start lettering in phosphor green on the readout and in the guide | Title face, size, and position |
| The guide dialog | Grid, containers, and photographs |
| The tube cut | Signature motion |
| Atkinson as the default text face | A second text face, when the subject needs one |
| Gutter, page width, focus outline shape, 100svh minimum height | Focus outline color, through `--focus` |
| The lead line, the facts line, and the trailer button | The button's hover color, through `--tint` and `--ink` |

### The channels as built

Colors listed are the main ground. "Scroll" means the motion follows scroll position. "Loop" means it runs on its own and the pause button stops it.

| No. | Channel | Ground | Title | Picture and layout | Signature motion |
| --- | --- | --- | --- | --- | --- |
| 01 | Six games | `#05060f` | Jersey, white and gold | Pixel canvas with a gold WELCOME sign, then the full name, the A button, and a cartridge menu | Loop: six games play at once and answer the A button. The tank lights up blocks of the sign |
| 02 | Hello | `#140b08` | Atkinson 800 | A Philippine beach at sunset, name along the bottom | Scroll: the picture opens from TV size to full frame |
| 03 | Faith | `#eef0ec` | Fell | A plain church full of daylight, then a tulip field with the five points | Scroll: daylight rises, the five letters grow |
| 04 | Connecting dots | `#000000` | Hanken 600 | A keynote photo, the night sky pinned, one closing line | Scroll: one line joins six dots |
| 05 | Teaching | `#02283c` | Andika | A studio microphone behind one very large word | Scroll: syllables light in turn. Loop: the sound bars move |
| 06 | Computers | `#17181b` | Jersey | A Windows 95 PC beside the text, then a strip of ports | Scroll: the camera slides along the ports |
| 07 | Small things | `#f4f1ea` | Shantell 700 | A hand writing on one side, a Kindle in the sun below | Scroll: the pen moves and the underlines are written |
| 08 | All twelve shows | `#120d0a` | Franklin 900 | A room of old sets, then a wall of monitors | Scroll: the monitors switch on |
| 09 | Stranger Things | `#05070c` | Logo | Foggy woods, then bulbs beside the story | Scroll: the logo halves meet, the woods flip upside down, the bulbs blink |
| 10 | Dark | `#050605` | Logo | One cave photo, mirrored down the middle | Scroll: the halves fold together |
| 11 | Avatar | `#f0e6cf` | Logo | Water, earth, fire, and air side by side | Scroll: the four strips slide in from above and below |
| 12 | Designated Survivor | `#0d0e10` | Logo | The empty Oval Office behind the story | Scroll: the lights come on |
| 13 | House of Cards | `#0b0d14` | Logo | The Capitol, pinned, with two texts below | Scroll: dusk turns to night |
| 14 | The Newsroom | `#edf2f6` | Raleway 300, uppercase | A studio floor, thin blue capitals, a lower third, a ticker | Loop: the ticker crawls. Scroll: the title comes into focus like a camera |
| 15 | The Morning Show | `#ffc93c` | Logo | Manhattan at sunrise, seen through dots | Scroll: the dots open into the full picture |
| 16 | Silicon Valley | `#e9f2ea` | Logo | Apple Park from the air | Scroll: the camera pulls out |
| 17 | The Wonder Years | `#1a100b` | Logo | A strip of home-movie frames | Scroll: the film is pulled through |
| 18 | Pete & Pete | `#3e5636` | Logo | Red flannel, a shirt label, one big note and one little | Scroll: a street print drops in |
| 19 | All That | `#ffd60a` | Luckiest, red in a black oval | A concert stage, a card of green slime, two stickers | Scroll: the logo bursts in and the slime runs down |
| 20 | Beavis and Butt-Head | `#0a0a0a` | Logo | The logo on the screen of a real old TV | Loop: the tube light changes in steps |
| 21 | All twelve films | `#0a0304` | Rokkitt 800 | The program on a cinema screen above the seats | Scroll: the projection widens |
| 22 | Pirates of Silicon Valley | `#0b0b0c` | Racing, white and slanted | A torn flag above an Apple II and an Altair | Scroll: the title races in, the flag swings, the two camps close in |
| 23 | The Steve Jobs films | `#ffffff` | Logos and Hanken 600 | Macintosh, NeXT, and iMac, one per screen | Scroll: each machine makes its own entrance |
| 24 | Antitrust | `#04101f` | Michroma, white and orange | Six camera feeds in one blue, the story below | Scroll: the feeds push in and the title types itself |
| 25 | BlackBerry | `#ffffff` | Logo | The phone, life-size, beside the text | Loop: the red light blinks |
| 26 | Tschick | `#8cc6e2` | Yellowtail, white | A Brandenburg road, a crossed-out Berlin sign, a Lada on a postcard | Scroll: the title is brushed on, the road runs on, the car drives in |
| 27 | Stand by Me | `#16243f` | Podkova 800, uppercase | A wooden railroad bridge into the forest at dusk | Scroll: you walk out onto the trestle |
| 28 | Crater | `#06080b` | Montserrat 500, spaced capitals | A lunar rover, with the title inside a ring of blue light | Scroll: the ring is drawn and Earth rises |
| 29 | The Goldfinch | `#0f0c09` | Rock Salt, ochre | The painting beside its wall label | Scroll: one light finds the bird, the title is brushed on |
| 30 | Harry Potter | `#0d0a08` | Logo, in parchment gold | The Glenfinnan steam train, then a dining hall under candles | Scroll: the train moves on, the candles float |
| 31 | Jack | `#fdfcf6` | Logo | A treehouse with pencil marks beside it | Scroll: one mark outgrows the others |
| 32 | Peter Pan | `#05060c` | Marcellus, gold | London at dusk, clouds, and the moon | Scroll: the city drops away as you climb |
| 33 | Angels & Demons | `#0d1312` | Cormorant 600, red ampersand | Saint Peter's Square from the dome, a stone angel beside the text | Scroll: the title turns over like an ambigram, the square turns |
| 34 | Connect with me | `#170d0a` | Atkinson 800 | The coast of channel 02 after sunset, five big network buttons | Scroll: the picture settles |

The page at `/credits/` is not a channel. It is a plain dark page with one list for photographs and one for logos, and each entry names the author, the license, the source, and the edits.

## Colors

The set uses few colors. The channels use many, and those stay inside their own frame.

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

**The Flood Rule.** A channel commits to its ground across the whole screen, on a desktop too, where the picture is smaller than the ground. It is not a tinted strip on a neutral page.

**The No Sharing Rule.** Neighboring channels never share a ground or a title face. Channel colors stay as literals in that channel's CSS and do not become global tokens.

**The Readable Ground Rule.** Body text meets 4.5:1 against the ground it sits on. Text over a photograph gets help first: a dark gradient, a glow behind the logo, or a solid plate. Channels 09, 30, and 19 show one of each. Check the brightest part of the picture at both ends of the scroll, because the picture moves under the text.

## Typography

**Set Font:** Press Start (with monospace)
**Text Font:** Atkinson (with sans-serif)

The site ships 21 self-hosted font files. Atkinson Hyperlegible Next sets most running text and is the only preloaded face. Press Start is the voice of the set and of the small labels on channel 01. The other 19 belong to channels, and most weigh under 4 KB.

### Hierarchy

- **Channel title** (face and size per channel, usually a `clamp()`, from about 2.5rem on phones to between 3.25rem and 5.5rem on desktops. Two words that act as pictures go higher: "confidence" on 05 and the five letters on 03): the largest type on its channel. Channel 01 has the only `h1`. The other channels about Juan Karlo and the two listings use `h2`. Each show and film uses `h3`.
- **Game title** (Jersey 400, 1): "Hi, I'm Juan Karlo de Guzman" on channel 01. The name is white on black at 4.25rem on desktops, on one line. Between 60rem and 80rem it scales down to as little as 3rem, so it stays clear of the list beside it. Press Start was dropped here because the name was hard to read in it.
- **Lead** (600, `clamp(1.375rem, 2vw, 1.75rem)`, 1.3): the first line of a story. It says what the title is about, or the one thing to take away.
- **Body** (400, 1.125rem, 1.6): running text. Channels raise it to 1.1875rem or a fluid size when the frame has room.
- **Guide title** (400, `clamp(0.95rem, 2.4vw, 1.5rem)`, 1.4): tile lettering at the top of the guide.
- **Guide group** (700, 1.25rem, 1.3): the label over each list in the guide.
- **Readout** (400, 0.6875rem, 1.7): the channel number and name on the remote, 0.625rem on phones. This size is for the remote alone.
- **Hint** (400, 0.8125rem, 1.2): "Open the guide" under the readout.

The root size is the browser's own at every width. Type stops growing at the top of its `clamp()`, so a large monitor gets more ground and the same text.

### Body text

Almost every paragraph has a measure between 30ch and 60ch, or sits in a container that limits it. Most channels use 44ch to 52ch. Short centered copy is fine. Longer copy is set left.

A channel may set running text in its own face when the subject calls for it. Hanken does this on 04 and 23. Those faces keep basic Latin in their files. A decorative title face never sets a paragraph.

### Writing for people who scan

Most visitors read a fifth of a page. So the lead line comes first and holds the point, a paragraph has at most three or four short sentences, and each paragraph has one idea: first the title, then Juan Karlo. The facts line under it gives the network or the years, and the trailer button comes last. Keep that order on a new channel.

### Named Rules

**The Real Lettering Rule.** A title uses its own logo when an openly licensed file exists. If not, it uses the open face closest to the lettering on its poster or title card, in that title's own colors. Look at the real poster before choosing. A face that only suits the mood is wrong.

**The Cut Letters Rule.** A face that sets only a title is cut to the letters of that title. Change the title, and its row in `scripts/fetch-fonts.py` has to change too.

**The Reuse Rule.** Two channels may use the same face when they are far apart and it does a different job. Atkinson, Hanken, Fell, and Jersey do this today.

## Layout

Every channel is a one-column grid at least 100svh tall. It may grow taller when its text needs the room. Text and controls keep to the gutter. Below 60rem the gutter is `clamp(1.25rem, 5vw, 5rem)` and photographs run to the edge. From 60rem it is `max(5vw, (100vw - 72rem) / 2)`, which centers everything on a 72rem page.

**The Framed Scene Rule.** From 60rem, a scene with the class `frame` is `--scene` tall (`clamp(20rem, 56svh, 32rem)`), as wide as the page, with 6px corners. A visitor who lands on a channel sees the picture, the title, and the start of the text in one look. The class `long` marks a tall scroll wrapper. It has its height only on phones, where the picture stays pinned while it changes. Channel 04 is the one scene that stays pinned on desktops.

A `.story` has two columns on a desktop, the lead on the left and the text on the right. When the channel after it has the same frame and columns, one of the two is mirrored. Channels 13, 27, and 31 are.

On a tall monitor, a channel sits in the middle of the window as one block. Anything placed on the picture has to sit in the same grid cell as the picture, or it stays behind.

The main breakpoint is 60rem. Below it a channel stacks, though it keeps its idea: the listing stays a listing and the wall of feeds stays a wall. At 40rem and below, full-height photographs switch to a portrait crop, and the remote stretches across the bottom of the screen. The guide changes from one column to three at 56rem.

The remote is fixed at the bottom right and covers whatever is behind it. Channels leave room for it with bottom padding, usually between 5rem and 9rem. Check the last line of text at 320px wide.

### Adding a channel

1. Look at the channel before it and the one after it, in the table and on screen. Compare where the title sits, how the photograph sits in the frame, and how the text is held. If two of those match a neighbor, change the layout first. Channels 12 and 13 both show a government building, but one is a single room behind text and the other is a pinned exterior with the text underneath.
2. Add an entry to `src/lib/channels.ts`, with its trailers if the studio or network has uploaded one. Its number, guide link, and listing row come from its place in that list. Give it a `short` name if the full one is too long for the readout on a phone.
3. Wrap the markup in `<Channel id="...">`, and give the heading the id `...-title`, because the section is labeled by it. End the text with `<More id="..." />` for the facts line and the trailer button.
4. Look for an openly licensed logo and add it to `src/logos/` with its credit. Without one, follow the Real Lettering Rule, and check that no neighbor uses the same face. Add its row to `FACES` in `scripts/fetch-fonts.py` and its `@font-face` rule to `app/globals.css`.
5. Write the CSS in the stylesheet for its group. Set `--focus` when phosphor would be hard to see on the ground.
6. Lay out the finished picture first and add motion afterward. Add any loop to the `.still` selector in `app/globals.css`.
7. When the count of shows or films changes, update the copy that says "twelve" and the grids that assume it. `.monitors` on 08 is a grid of four by three on desktops, and `.program` on 21 splits into two columns. The last section of the guide is placed with a fixed negative margin.

## Elevation & Depth

There are no drop shadows. The set is flat and separated by a 2px line. Depth inside a channel comes from the photographs and from light. The screen on 21 glows into the room, the phone light on 25 glows red, and one lamp finds the painting on 29. Those glows are `box-shadow` or a mask, and none of them lifts a card off the page.

The remote sits above the channels at `z-index: 10`. The guide is a modal `dialog` over a backdrop of `rgb(5 6 15 / 0.7)`.

## Shapes

The set uses a 6px radius on the remote and on the guide's close button. Everything inside the remote is square and divided by 2px lines.

Channels take their corners from the object they show. The town sign on 26 has the rounded corners of a real one. The slime card and stickers on 19 are soft. Photographs run to the edge on phones and have 6px corners in a desktop frame. The network buttons on 34 have 12px corners.

### Photographs

`Photo.astro` prints every photograph as AVIF in up to four widths, 640 to 2400 pixels, and one WebP file for browsers without AVIF. The source files are cut from the originals at up to 2560 pixels wide. Set `sizes` to the width the photo takes up, or the browser fetches a file that is too small and the picture looks soft. Count the zoom in: a photo that a motion scales by 1.2 needs a file 1.2 times as wide. A wide photo that fills a phone screen takes the `tall` prop. Phones then get the middle of it, cropped three by four, so the picture stays sharp. When the subject sits off center, move `object-position` for that crop in the 40rem block of the stylesheet.

**The Real Photograph Rule.** Every channel after the first uses real photographs of real places and things. The picture is taken from the world of the title: a cave for Dark, a trestle for Stand by Me. It is never a still, a poster, or character art. The real footage is one press away, in the official trailer.

**The Say What It Is Rule.** The photograph has to match the words beside it. A Windows 95 paragraph needs a machine that runs Windows 95. Alt text names the real place or object, not the fictional one.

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

Channel 08 is a wall of monitors, one per show. Channel 21 is a cream cinema screen whose rows turn red on hover. Both are plain links to channels, and they look different on purpose.

### Trailer button and player

A plain YouTube link with a 2px border, a play icon, the words "Watch the trailer", and the name of the channel that uploaded it. With scripts on, it opens a dialog up to 64rem wide with the YouTube player inside. The frame is made on the press and removed on close, so the page never contacts YouTube before that. Four titles have no official upload and show no button.

### Network buttons

Channel 34 only. Five buttons, at least 4.25rem tall, each with the network's name, mark, and color. They stand in one row on a desktop and stack on a phone. The handle is never written on the page. The marks come from Simple Icons. The fine print below them holds the copyright notice.

## Motion

Most signature motions use scroll-driven animation, so the visitor moves the picture by reading. Entrances ease with `--out` (`cubic-bezier(0.16, 1, 0.3, 1)`). Motion that tracks the scroll evenly uses `--even`, which is `linear`.

A motion comes from its title: the film is pulled through the gate on 17, the camera racks focus on 14, the letters are typed on 24 and brushed on 26. If the same move would suit any other channel, look for a better one.

Loops run only on the channel being watched, which carries the class `on`. The canvas on 01 watches its own visibility and draws about 30 frames a second.

The pause button puts `.still` on the root element. That pauses each CSS loop (the sound bars on 05, the ticker on 14, the tube on 20, and the light on 25), stops the canvas, and turns off the tube cut. Scroll-driven motion continues, because pausing it would leave a picture half finished.

With `prefers-reduced-motion: reduce`, loops and scroll animations are never applied. Pictures show their finished state and channels change with a plain jump. On 01 the A button still works, and each press shows its result as a still picture.

### Named Rules

**The Landing Rule.** The remote and the guide drop a visitor at the top of a channel. At that point the title is already readable and clear of the remote, so a title never starts its scroll motion from nothing at `contain 0%`. A desktop frame has almost finished its `contain` range when a visitor lands on it. Something that should leave the picture uses the `exit` range there.

**The Finished Picture Rule.** The CSS outside the motion query shows the finished state. Keyframes say where a thing comes from. A browser without scroll timelines then shows a complete picture.

**The Loop Register Rule.** A new CSS loop is added to the `.still` selector in the same change. Otherwise the pause button misses it.

## Technical Notes

- Write easing as `var(--even)` or `var(--typed)` in any `animation` shorthand that uses a timeline. With a literal `linear` or `steps()`, the CSS minifier folds `animation-timeline` into the shorthand, and browsers reject the result.
- Set `animation-timeline` after the `animation` shorthand, because the shorthand resets it.
- Channels use `overflow: clip`. With `overflow: hidden` the channel becomes a scroll container, and view timelines inside it follow the channel in place of the page.
- When things inside a frame move with the scroll, put a named `view-timeline` on the frame and refer to it from them.
- Channels after the first have `content-visibility: auto`, which keeps the first load small. Their heights are guesses until they are drawn, so a jump past the next channel puts `measured` on the root element. That lifts the rule, and the jump lands exactly. Its typefaces then load and can shift the page, so `land()` in `remote.ts` lands once more when they are ready.
- During a tube cut the old channel stays up for at most 250ms while the new photograph decodes. The neighbors of the current channel load early.
- Put `mix-blend-mode` on the element that is animated or positioned. On a child, it blends inside that element's own layer and shows a black box.
- Class names are global across `me.css`, `shows.css`, and `films.css`. Each section also gets its channel id as a class. Search all three files, plus `globals.css`, before adding a name. The same goes for keyframes, timeline names, and SVG ids.
- The Content Security Policy blocks inline styles, remote fonts, and `data:` fonts. It allows one frame source, `www.youtube-nocookie.com`. `assetsInlineLimit: 0` in `astro.config.mjs` keeps small fonts as files. Pass per-item values with classes, as `.turn-3` and `.at-2` do, and not with a `style` attribute.

## Do's and Don'ts

### Do:

- Do flood the screen with one committed ground, or with a split that is the idea of the channel.
- Do check every change at a normal laptop window, about 1440 by 800, and on a large monitor. Nothing on a desktop should be wider than the page or make a visitor lean back.
- Do keep the remote, tile lettering, and tube cut the same on every channel.
- Do give the context of a show or film before Juan Karlo's connection to it.
- Do leave `alt` empty on a photograph that only sets the mood, and describe one that carries meaning.
- Do keep primary controls at 44px or more.
- Do keep the faith channel plain and calm. It is never styled as a game or a joke.

### Don't:

- Don't repeat a neighbor's skeleton with new colors.
- Don't put one retro skin over the whole site. Tile lettering belongs to the set and to channel 01.
- Don't use stills, posters, copied clips, or character art from any title. A copyright notice doesn't make that allowed. Link the official trailer.
- Don't write the social handle on the page.
- Don't edit the face, body, or actions of a real person in a photograph. Cropping is fine.
- Don't use the readout size for anything a visitor needs to read in a channel.
- Don't add a loop that the pause button cannot stop.
- Don't add a contact form. Channel 34 has social links only.
