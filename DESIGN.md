---
name: whoisjk.me
description: One family TV with thirty-four channels, where every part of JK's life gets its own picture and the set around it stays the same.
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
    fontFamily: "Press Start, monospace"
    fontSize: "clamp(1.625rem, 3.6vw, 3.25rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.04em"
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

The visitor's screen is the family TV with a Family Computer plugged in. Each part of JK's life is a channel that fills the whole frame. A channel has its own ground, lettering, and layout, and it borrows none of them from the channel beside it.

The set is the constant. It is a dark plate with green tile lettering that names the channel, a remote, a guide, and a cut where the picture collapses to a line. The set looks the same over a whitewashed church and over orange slime, so a visitor always knows how to leave.

There is no shared card, section header, or page accent. A new channel starts from its subject. Consistency comes from the set, the text face, and the rules below.

**Key Characteristics:**

- 34 full-frame channels on one page, in a fixed running order
- One remote and one guide, unchanged on every channel
- Original flat drawings, mostly inline SVG, with a pixel canvas on the first channel
- Motion tied to scroll position, with a small number of loops that can be paused

### What the set owns and what a channel owns

| The set, the same everywhere | The channel, its own every time |
| --- | --- |
| The remote and its place on screen | Ground color and every other color inside the frame |
| Press Start lettering in phosphor green on the readout and in the guide | Title face, size, and position |
| The guide dialog | Grid, containers, and drawing |
| The tube cut | Signature motion |
| Atkinson as the default text face | A second text face, when the subject needs one |
| Gutter, focus outline shape, 100svh minimum height | Focus outline color, through `--focus` |

### The channels as built

Colors listed are the main ground. "Scroll" means the motion follows scroll position. "Loop" means it runs on its own and the pause button stops it.

| No. | Channel | Ground | Title face | Layout | Signature motion |
| --- | --- | --- | --- | --- | --- |
| 01 | Six games | `#05060f` | Press Start | Pixel canvas on top, cartridge menu below | Loop: six games play at once and answer the A button |
| 02 | Hello | `#0b0b0d` | Atkinson 700 | Seven color bars with a fact on each, name below | Scroll: bars drop from the top |
| 03 | Faith | `#e3e8ea` | Fell | Three church windows, centered text, TULIP columns, hymn board | Scroll: daylight shifts through the glass, initials rise |
| 04 | Connecting dots | `#000000` | Hanken 600 | Three keynote slides, the middle one pinned | Scroll: one line joins six dots |
| 05 | Teaching | `#ffb02e` | Andika | A dictionary entry under one very large word | Scroll: each syllable jumps in turn |
| 06 | Computers | `#008080` | Jersey | Three desktop windows and a taskbar | Loop: a prompt cursor blinks |
| 07 | Small things | `#17443a` | Shantell 700 | A dotted paper pad beside an e-reader, both tilted | Scroll: underlines are written from right to left |
| 08 | All twelve shows | `#0b1c8c` | Franklin 900 | TV listings in two columns of six | Scroll: rows flip into place in order |
| 09 | Stranger Things | `#07101c` | Gloock | Painted alphabet wall above, outlined title below | Loop: bulbs spell FRIENDS |
| 10 | Dark | `#101413` | Josefin 200 | Text at upper left and lower right, a knot between them | Scroll: the knot turns |
| 11 | Avatar | `#14507f`, `#35532a`, `#7d1a12`, `#d08a1d` | Almendra 700 | Four element quarters behind one medallion | Scroll: water shifts. Loop: fire flickers |
| 12 | Designated Survivor | `#0c1b33` | Domine 700 | A list of offices in a dark panel, the story beside it | Scroll: offices are struck through |
| 13 | House of Cards | `#c5cace` | Cinzel 700 | Title over a black aside, card tower on the right | Scroll: the tower stacks by tier |
| 14 | The Newsroom | `#0d3a78` | Franklin 900 | Huge title, lower third, ticker | Loop: ticker crawls. Scroll: lower third slides in |
| 15 | The Morning Show | `#ff8f6b` | Lexend 600 | A field of 48 dots, text on the right | Scroll: one dot rises like a sun |
| 16 | Silicon Valley | `#d7f0ff` | Rubik 800 | Wide title and two text columns over a toy campus | Scroll: buildings grow |
| 17 | The Wonder Years | `#1d1512` | Yellowtail | Three home-movie frames between sprocket holes | Scroll: the reel advances |
| 18 | Pete & Pete | `#f0c419` and `#35a7a1` | Bowlby | Split ground, white title plate, one big and one little flannel frame | Scroll: the two frames slide in from opposite sides |
| 19 | All That | `#4a169e` | Titan | Slime splat over two tilted stickers | Loop: the splat wobbles |
| 20 | Beavis and Butt-Head | `#6b7a4a` | Londrina 900 | A TV set seen from behind a couch | Loop: the tube changes color in steps |
| 21 | All twelve films | `#5d0a1c` | Rokkitt 800 | Cinema canopy over a two-column program board | Loop: canopy bulbs chase |
| 22 | Pirates of Silicon Valley | `#e7dcc0` | Pirata | Black flag, centered title, two camps of text | Scroll: the flag ripples |
| 23 | The Steve Jobs films | `#ffffff` | Hanken 300 | Three product panels, each with its part of the text | Scroll: machines rise one after another |
| 24 | Antitrust | `#0a141a` | Saira 500, uppercase | Wall of camera feeds around one large monitor | Loop: one feed flickers |
| 25 | BlackBerry | `#a9b7bd` | Barlow 600 | A handset with the story on its display | Scroll: key rows rise. Loop: the light blinks |
| 26 | Tschick | `#e3b23c` | Overpass 800 | Full-frame map, town sign, postcard | Scroll: the car drives the road |
| 27 | Stand by Me | `#d9893b` | Rokkitt 800 | Title over railroad tracks with text on the ties | Scroll: ties pass underfoot |
| 28 | Crater | `#04060c` | Oxanium 700 | A moon larger than the frame carries the text | Scroll: the rover crosses the edge and Earth rises |
| 29 | The Goldfinch | `#17322a` | Sorts | A framed painting and its wall label | Loop: the bird tilts its head |
| 30 | Harry Potter | `#0b1030` to `#3a2030` | Metamorphous | One parchment letter under candles | Loop: candles float |
| 31 | Jack | `#8fd0ee` | Schoolbell | A door frame with pencil marks, a giant name beside it | Scroll: one mark outgrows the others |
| 32 | Peter Pan | `#142a63` to `#6f9fc4` | Fondamento | Text at upper left over a London skyline | Scroll: the flight path draws. Loop: the star twinkles |
| 33 | Angels & Demons | `#2a0d10` | Cinzel 700 | A great square from above with text at its center | Scroll: the columns gather |
| 34 | Find me | `#7dff8a` | Atkinson 800 | Large question over five full-width link rows | Scroll: rows draw in from the left. The icon moves on hover |

## Colors

The set uses few colors. The channels use many, and those stay inside their own frame.

### Primary

- **Phosphor** (`#7dff8a`): the readout, the guide title and its numbers, the current guide item, the pressed remote button, text selection, and the default focus outline. Channel 34 floods the frame with it as the sign-off.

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

**The Flood Rule.** A channel commits to its ground across the whole frame. It is not a tinted strip on a neutral page.

**The No Sharing Rule.** Neighboring channels never share a ground or a title face. Channel colors stay as literals in that channel's CSS and do not become global tokens.

**The Readable Ground Rule.** Body text meets 4.5:1 against the ground it sits on. When a gradient or a drawing gets too light, the text moves to a solid plate or stays on the dark part, as it does on channels 26 and 32.

## Typography

**Set Font:** Press Start (with monospace)
**Text Font:** Atkinson (with sans-serif)

The site ships 30 self-hosted font files. Atkinson Hyperlegible Next sets most running text and is the only preloaded face. Press Start is the voice of the set and of channel 01. The other 28 belong to channels.

### Hierarchy

- **Channel title** (face and size per channel, usually a `clamp()`, from about 2.5rem on phones to as much as 20rem, with line height between 0.75 and 1.05): the largest type on its channel. Channel 01 has the only `h1`. The other channels about JK and the two listings use `h2`. Each show and film uses `h3`.
- **Game title** (400, `clamp(1.625rem, 3.6vw, 3.25rem)`, 1.15): "Hi, I'm JK." on channel 01.
- **Body** (400, 1.125rem, 1.6): running text. Channels raise it to 1.1875rem or a fluid size when the frame has room.
- **Guide title** (400, `clamp(0.95rem, 2.4vw, 1.5rem)`, 1.4): tile lettering at the top of the guide.
- **Guide group** (700, 1.25rem, 1.3): the label over each list in the guide.
- **Readout** (400, 0.6875rem, 1.7): the channel number and name on the remote, 0.625rem on phones. This size is for the remote alone.
- **Hint** (400, 0.8125rem, 1.2): "Open the guide" under the readout.

The root size grows to 112.5% at 110rem wide. It grows to 137.5% at 140rem wide when the window is also at least 70rem tall.

### Body text

Almost every paragraph has a measure between 30ch and 60ch, or sits in a container that limits it. Most channels use 44ch to 52ch. Short centered copy is fine. Longer copy is set left.

A channel may set running text in its own face when the subject calls for it. Hanken does this on 04 and 23, Franklin on 14, Fell on the e-reader in 07, and Jersey in the prompt on 06. Those faces keep basic Latin in their files. A decorative title face never sets a paragraph.

### Named Rules

**The Cut Letters Rule.** A face that sets only a title is cut to the letters of that title. Change the title, and its row in `scripts/fetch-fonts.py` has to change too.

**The Reuse Rule.** Two channels may use the same face when they are far apart and it does a different job. Six faces do this today: Atkinson, Hanken, Fell, Franklin, Cinzel, and Rokkitt.

## Layout

Every channel is a one-column grid at least 100svh tall. It may grow taller when its text needs the room. Text and controls keep to the gutter (`clamp(1.25rem, 5vw, 5rem)`), and drawings may run to the edge.

The main breakpoint is 60rem. Below it a channel stacks, though it keeps its idea: the listing stays a listing and the wall of feeds stays a wall. At 40rem and below, some drawings are resized or trimmed, and the remote stretches across the bottom of the screen. The guide changes from one column to three at 56rem.

The remote is fixed at the bottom right and covers whatever is behind it. Channels leave room for it with bottom padding, usually between 5rem and 9rem. Check the last line of text at 320px wide.

### Adding a channel

1. Look at the channel before it and the one after it, in the table and on screen. Compare where the title sits, what shape the drawing takes, and how the text is held. If two of those match a neighbor, change the layout before drawing anything. Channels 12 and 13 both divide the frame on desktops, but one uses two full-height panels and the other sets a title and an aside against an open drawing.
2. Add an entry to `src/lib/channels.ts`. Its number, guide link, and listing row come from its place in that list. Give it a `short` name if the full one is too long for the readout on a phone.
3. Wrap the markup in `<Channel id="...">`, and give the heading the id `...-title`, because the section is labeled by it.
4. Pick a title face no neighbor uses. Add its row to `FACES` in `scripts/fetch-fonts.py` and its `@font-face` rule to `app/globals.css`.
5. Write the CSS in the stylesheet for its group. Set `--focus` when phosphor would be hard to see on the ground.
6. Draw the finished picture first and add motion afterward. Add any loop to the `.still` selector in `app/globals.css`.
7. When the count of shows or films changes, update the copy that says "twelve" and the grids that assume it. `.listings` and `.program` have six rows and style item seven as the top of the second column. The last section of the guide is placed with a fixed negative margin.

## Elevation & Depth

There are no drop shadows. The set is flat and separated by a 2px line. Depth inside a channel comes from the drawing: beveled borders on the windows of 06, layered shapes on 28, a radial light on the wall of 29. The one inset shadow in the CSS shades the craters on 28.

The remote sits above the channels at `z-index: 10`. The guide is a modal `dialog` over a backdrop of `rgb(5 6 15 / 0.7)`.

## Shapes

The set uses a 6px radius on the remote and on the guide's close button. Everything inside the remote is square and divided by 2px lines.

Channels take their corners from the object they draw. The medallion on 11 is a circle on desktops. The handset on 25 is rounder at the bottom than at the top. The parchment on 30 has a torn edge made with `clip-path`. No channel radius is a token.

### Drawings

Drawings are flat shapes in the channel's palette, usually inline SVG and sometimes CSS. The 01 sprites are character grids in `src/lib/sprites.ts`, painted at a whole-number scale so every pixel is the same size.

**The Original Drawings Rule.** Everything drawn for a show, film, or game is original. No logos, stills, or character art. A channel suggests its title through an object or a setting, such as a card tower, a road, or a floppy disk on a flag. The marks beside the links on 34 only identify where each link goes.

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

Channel 01 only. The A button is a 64px red circle with a 4px `#7c1210` border. It shrinks to 0.9 when pressed. The white letter measures 5.13:1 on the red. One press reaches all six games. The menu beside it is a numbered list in tile lettering, with a red pointer on hover and focus.

### Listings and program

Channel 08 uses blue rows that turn yellow on hover and focus. Channel 21 uses a cream board whose rows turn red. Both are plain links to channels, and they are drawn differently on purpose.

### Social rows

Channel 34 only. Five dark rows at least 4.5rem tall, each with an icon, a name, and a handle. A row turns white on hover. Focus draws a phosphor outline inside the row.

## Motion

Most signature motions use scroll-driven animation, so the visitor moves the picture by reading. Entrances ease with `--out` (`cubic-bezier(0.16, 1, 0.3, 1)`). Motion that tracks the scroll evenly uses `--even`, which is `linear`.

Loops run only on the visible channel. Channels after the first have `content-visibility: auto`, so their loops do not run while the browser skips them. The canvas on 01 watches its own visibility and draws about 30 frames a second.

The pause button puts `.still` on the root element. That pauses each CSS loop, stops the canvas, and turns off the tube cut. Scroll-driven motion continues, because pausing it would leave a picture half drawn.

With `prefers-reduced-motion: reduce`, loops and scroll animations are never applied. Pictures show their finished state and channels change with a plain jump. On 01 the A button still works, and each press shows its result as a still picture.

### Named Rules

**The Finished Picture Rule.** The CSS outside the motion query draws the finished state. Keyframes describe where a thing comes from. A browser without scroll timelines then shows a complete picture.

**The Loop Register Rule.** A new CSS loop is added to the `.still` selector in the same change. Otherwise the pause button misses it.

## Technical Notes

- Write linear easing as `var(--even)` in any `animation` shorthand that uses a timeline. With a literal, the CSS minifier folds `animation-timeline` into the shorthand, and browsers reject the result.
- Set `animation-timeline` after the `animation` shorthand, because the shorthand resets it.
- Channels use `overflow: clip`. With `overflow: hidden` the channel becomes a scroll container, and view timelines inside it follow the channel in place of the page.
- When a drawing's inner shapes move with the scroll, put a named `view-timeline` on the SVG or its wrapper and refer to it from the shapes.
- Class names are global across `me.css`, `shows.css`, and `films.css`. Each section also gets its channel id as a class. Search all three files, plus `globals.css`, before adding a name. The same goes for keyframes, timeline names, and SVG ids.
- The Content Security Policy blocks inline styles, remote fonts, and `data:` fonts. `assetsInlineLimit: 0` in `astro.config.mjs` keeps small fonts as files. Pass per-item values with classes, as `.turn-3` and `.at-2` do, and not with a `style` attribute.

## Do's and Don'ts

### Do:

- Do flood the frame with one committed ground, or with a split that is the idea of the channel.
- Do keep the remote, tile lettering, and tube cut the same on every channel.
- Do give the context of a show or film before JK's connection to it.
- Do set decorative drawings to `aria-hidden="true"`, and describe a drawing that carries meaning.
- Do keep primary controls at 44px or more.
- Do keep the faith channel plain and calm. It is never styled as a game or a joke.

### Don't:

- Don't repeat a neighbor's skeleton with new colors.
- Don't put one retro skin over the whole site. Tile lettering belongs to the set and to channel 01.
- Don't use logos, stills, or character art from any title.
- Don't use the readout size for anything a visitor needs to read in a channel.
- Don't add a loop that the pause button cannot stop.
- Don't add a contact form. Channel 34 has social links only.
