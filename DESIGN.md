---
name: whoisjk.me
description: One family TV with thirty-eight channels, where every part of Juan Karlo's life gets its own picture and the set around it stays the same.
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
  sign:
    fontFamily: "Cubao, sans-serif"
    fontSize: "clamp(5rem, min(13.4vw, 30svh), 20rem)"
    fontWeight: 400
    lineHeight: 0.8
  game-title:
    fontFamily: "Recursive, sans-serif"
    fontSize: "clamp(2.5rem, min(4.25vw, 10svh), 8rem)"
    fontWeight: 800
    lineHeight: 1
  guide-title:
    fontFamily: "Press Start, monospace"
    fontSize: "clamp(0.95rem, 2.4vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.4
  guide-group:
    fontFamily: "Recursive, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Recursive, sans-serif"
    fontSize: "clamp(1.1875rem, min(1.44vw, 2.85svh), 1.875rem)"
    fontWeight: 400
    lineHeight: 1.55
  lead:
    fontFamily: "Recursive, sans-serif"
    fontSize: "clamp(1.75rem, min(2.7vw, 5.4svh), 3.5rem)"
    fontWeight: 600
    lineHeight: 1.18
  readout:
    fontFamily: "Press Start, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.7
  hint:
    fontFamily: "Recursive, sans-serif"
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

**Creative North Star: "One set, thirty-eight channels"**

Design Read: the autobiography of one person, for people who want to know him, in the visual language of a family TV. Dials: ENERGY 3, RHYTHM 3, MOTION 3. The identity motif is the set itself: the remote, the tile lettering, and the cut between channels.

The visitor's screen is the family TV with a Family Computer plugged in. Each part of Juan Karlo's life is a channel with its own ground, lettering, and motion, and it borrows none of them from the channel beside it. Its picture fills the window on a phone and on a desktop, so each channel reads as a place the visitor has walked into.

The set is the constant. It is a dark plate with green tile lettering that names the channel, a remote, a guide, and a quick cut from one channel to the next. The set looks the same over a page of Scripture and over a red stage curtain, so a visitor always knows how to leave.

There is no shared card, section header, or page accent. A new channel starts from its subject. Consistency comes from the set, the text face, and the rules below.

**Key Characteristics:**

- 38 channels on one page, in a fixed running order
- Pictures from edge to edge at every size, with large text on them along one side
- One line per channel that holds the point, for people who scan
- Two pinned strips that move sideways as the visitor scrolls: past, present, future on 03 and TULIP on 07
- One remote and one guide, unchanged on every channel
- Real photographs on every channel but the first, which is a pixel canvas
- The title's own logo where an openly licensed file exists, and a close typeface where it doesn't
- Depth in every picture, tied to scroll position, with one button to stop it

### What the set owns and what a channel owns

| The set, the same everywhere | The channel, its own every time |
| --- | --- |
| The remote and its place on screen | Ground color and every other color inside it |
| Press Start lettering in phosphor green on the readout and in the guide | Title face, size, and position |
| The guide dialog | Grid, containers, and photographs |
| The three channel cuts, and the depth of a scene | Signature motion |
| Recursive as the default text face | A second text face, when the subject needs one |
| Gutter, twelve columns, focus outline shape, 100svh minimum height | Focus outline color, through `--focus` |
| The lead line and the facts line | The shade under the text, through `--ground` and `--scrim` |

### The channels as built

Colors listed are the main ground. "Scroll" means the motion follows scroll position. "Loop" means it runs on its own and the pause button stops it.

| No. | Channel | Ground | Title | Picture and layout | Signature motion |
| --- | --- | --- | --- | --- | --- |
| 01 | Nine games | `#05060f` | Recursive 800, white and gold | Pixel canvas on one of three machines, three machine buttons with a photograph each, the full name, the A button, a cartridge menu | Loop: the games play at once and answer the A button. The Family Computer tank lights up the WELCOME sign |
| 02 | Hello | `#100d16` | Cubao Free, yellow with a red drop shade | A Philippine city street with the name across it, then a porch with a plastic chair and six painted signboards | Scroll: one jeepney crosses behind the name and another in front of it, day turns to night, somebody drags the chair over, and the signs swing into place |
| 03 | Connecting dots | `#000000` | Hanken 600 | A keynote, a strip with past, present, and future, the Acropolis in ruins and in a painting of its best days, then four photographs for how he gets to the bottom of things | Scroll: one line runs through every dot, then the ruins become the city |
| 04 | Teaching | `#12241d` | Andika | A blackboard lesson, one very large word, then an empty classroom with five snapshots: chalk, notebooks, whiteboard, test, class record | Scroll: the word is sounded out in three parts, the snapshots are laid down one by one, and on desktops the words wait beside them |
| 05 | Computers | `#cfccc4` | Plex 600 | Inside a PC, then seven parts laid out on a workbench, then three columns: then, now, next | Scroll: each part drops onto the bench |
| 06 | Small things | `#d6cebd` | Young Serif | Five tall strengths in the four CliftonStrengths colors, two photographs of a hand with a pen, a drawn Kindle Oasis among books and readers | Scroll: the strengths rise, and the pen scribbles. Loop: the Kindle turns a page every 1.5 seconds |
| 07 | Faith | `#14100b` | Cinzel for titles, Garamond for text, Hebrew for one line, Petit, Franklin, Plex | The father embracing his son in Rembrandt's painting, a page of Greek, a wrapped gift, five solas, a timeline, four stops, three hard questions, the Synod of Dort, TULIP on a strip, a Bach manuscript | Scroll: the light comes up, a checklist ticks itself off, one line runs through the years, a second picture opens inside a stop, five letters pass by sideways, the staff is ruled |
| 08 | All thirteen shows | `#171009` | Franklin 900 | A photograph of an old TV beside the list of shows. The glass shows a set, the cast, or a place from the show, with its title in the corner | The set tunes to the show a visitor points at. On a phone it follows the scroll |
| 09 | Stranger Things | `#05070c` | Logo, whole, with a red glow | Foggy woods with colored Christmas lights | Scroll: the lights blink in turn |
| 10 | Dark | `#050605` | Logo | One cave photo, mirrored down the middle | Scroll: the halves fold together |
| 11 | Avatar | `#d8caaa` | Logo | Water, earth, fire, and air side by side above a strip of parchment | Scroll: the four strips slide in from above and below |
| 12 | Designated Survivor | `#0d0e10` | Logo | The empty Oval Office behind the story | Scroll: the lights come on |
| 13 | Touch | `#0a0d13` | Hanken 600 in five photo tiles | City lights across Europe from space, with one red thread over them | Scroll: the thread ties five numbers together |
| 14 | House of Cards | `#0b0d14` | Logo | The Capitol on the left, the text on the right | Scroll: dusk turns to night while the text waits |
| 15 | The Newsroom | `#0a1c2e` | Raleway 300, uppercase | A television control room, thin white capitals, a lower third, a ticker | Loop: the ticker crawls. Scroll: the title comes into focus like a camera |
| 16 | The Morning Show | `#ffc93c` | Logo | Yellow on the left, Manhattan at sunrise on the right | Scroll: a field of dots grows and clears off the picture |
| 17 | Silicon Valley | `#0d2415` | Logo | Apple Park from the air, with the red letters standing on it | Scroll: the camera pulls out |
| 18 | The Wonder Years | `#1a100b` | Logo | A home-movie strip as tall as the window | Scroll: the film is pulled through |
| 19 | Pete & Pete | `#2f6b2a` | Logo | A house with a front lawn, an ice cream truck, one big note and one little | Scroll: the truck rolls by and the little note drops in |
| 20 | All That | `#2a0204` | Luckiest, red on a yellow oval | A red stage curtain, a burger from the sketch, two stickers | Scroll: the logo bursts in and the burger bounces up |
| 21 | Beavis and Butt-Head | `#120c1f` | Logo | The episode card with an invented title, then a couch beside the story | Scroll: the card snaps in the way the show's own does |
| 22 | All fifteen films | `#0a0304` | Rokkitt 800 | A film camera behind a clapperboard with the title on it, then a strip of film with one frame for each title | Scroll: the clapper closes and the strip runs past |
| 23 | Pirates of Silicon Valley | `#04140a` | Orbitron 800, white and slanted | A Macintosh against a Windows PC, then an Apple II and an Altair, half a window each | Scroll: the title races in and the two machines close on each other |
| 24 | The Steve Jobs films | `#d5d2cb` | Logos and Hanken 600 | Macintosh, NeXT, and iMac, one per screen | Scroll: each machine makes its own entrance |
| 25 | Antitrust | `#04101f` | Michroma, white and orange | A satellite dish, a page of C, network cables, Linux, and an upload bar | Scroll: the title types itself, the code runs, and the bar fills |
| 26 | BlackBerry | `#c3c2c1` | Logo | A Curve as tall as the window, beside the text | Scroll: it buzzes. Loop: the red light blinks |
| 27 | Tschick | `#ffd21f` | Yellowtail, white | A crossed-out Berlin sign, a blue Lada on a print, the three titles, and three snapshots of the trip | Scroll: the title is brushed on and the prints are dealt out |
| 28 | Stand by Me | `#101b33` | Alfa, uppercase | A ridge at sunset, a wooden railroad bridge, a campfire, two boys in silhouette, and a treehouse | Scroll: the title sinks behind the hill, then you walk out onto the trestle |
| 29 | Crater | `#06080b` | Montserrat 500, spaced capitals | Words in the black sky, Earth in a ring of blue light, a lunar rover, and the title along the ground | Scroll: Earth rises |
| 30 | The Goldfinch | `#0f0c09` | Rock Salt, ochre | A dark gallery with the painting at full height | Scroll: one light finds the bird, the title is brushed on |
| 31 | Interstellar | `#03050a` | The film's lettering, white, from gutter to gutter | A dust storm and a black hole in one window, a glacier, then a tunnel of bookshelves around the text | Scroll: the dust falls away and the black hole grows. The shelves run past, and STAY lights up in Morse code |
| 32 | Inception | `#0b1418` | Archivo Black, red | A Paris street, then a snowy mountain inside a rainy city, then a spinning top beside the text | Scroll: the street folds over itself, and the second dream opens inside the first. Loop: the top wobbles |
| 33 | Tenet | `#cdcbc4` | Logo, printed twice | One concert hall in red and the same hall upside down in blue, five Latin words as a grid, a carved stone, wind turbines | Scroll: the logo arrives from both ends, the rows slide in from opposite sides, and TENET stays when the other letters step back |
| 34 | Harry Potter | `#0d0a08` | Logo, in parchment gold | Hogwarts by day and by night, the Great Hall, wands, broomsticks, and the train | Scroll: night falls on the castle |
| 35 | Jack | `#13251a` | Logo | A treehouse, a clock, and four ages on one line | Scroll: the clock runs four times too fast |
| 36 | Peter Pan | `#05060c` | Marcellus, gold | A nursery window, an island, and a ship | Scroll: a fairy light leads you out of the window to the island |
| 37 | Angels & Demons | `#0d1312` | Cormorant 600, red ampersand | Saint Peter's Square, papyrus, a page from the Vatican archives, Galileo's book, and the four altars of science | Scroll: the title turns over like an ambigram, and the altars light up in turn |
| 38 | Connect with me | `#170d0a` | Cubao Free, white | A city street after dark, five network buttons, then the closing credits | Scroll: the picture settles |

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

**The Soft Paper Rule.** No channel uses white or near-white as a ground, because it hurts Juan Karlo's eyes. A light channel takes a muted paper color, about as bright as `#d6cebd` and never brighter than `#e4d9bd`. White is for text, icons, and small marks. A product photo shot on white gets `mix-blend-mode: multiply`, so its background takes the color of the channel.

**The Readable Ground Rule.** Body text meets 4.5:1 against what is behind it, and large text meets 3:1. Text on a photograph lies on the channel's shade, a gradient mixed from `--ground` that is almost solid under the words and clear over the subject. Measure it against the pixels of the photograph, at both ends of the scroll and at every window size, because the picture moves under the text.

## Typography

**Set Font:** Press Start (with monospace)
**Text Font:** Recursive Casual (with sans-serif)
**His Own Lettering:** Cubao Free (with Recursive)

The site ships 27 self-hosted font files. Recursive sets most running text, and on channel 01 also the name and the menu. Press Start is the voice of the set. Those two are on the first screen, so they are the only preloaded faces. The other 25 load when a visitor gets near the channel that uses them, and most weigh under 4 KB. `remote.ts` asks for the title faces of the channels on either side, so a title doesn't change its lettering on screen.

Cubao Free is Juan Karlo's own lettering. Aaron Amar, a Filipino designer, drew it from the signboards that jeepneys and buses carry. It sets his name on 02, the six boards, the last title on 38, the closing credits, and the titles of the two small pages. It is always in capitals, in one weight, and never sets a paragraph.

The font has a width axis, from 64% to 177%, because a sign painter stretches or squeezes each line until it fills the board. The six boards and the three lines of the name on a phone do the same. Each line has its own `font-stretch` in `me.css`, so all the lines of a board end at the same edge. On 38 and the small pages the width stays normal.

The rest of what he says is in [Recursive](https://www.recursive.design/) by Stephen Nixon, with its Casual axis all the way up. That end of the axis comes from [casual sign painting](https://www.recursive.design/process), letters made with single strokes of a brush, so it looks like the small lettering of the painter who did the boards. The shapes are simple enough for a paragraph on a phone. The file has weights 300 to 800. Its accents are in `recursive-accents.woff2`, which only the credits page needs.

`Recursive Stand-in` is Arial resized to the width of Recursive. On a slow connection it can show up first, and the lines then break in nearly the same places. `font-synthesis-weight: none` keeps the browser from faking a weight that a file doesn't have.

### Hierarchy

- **Channel title** (face and size per channel, a `clamp()` that follows both the width and the height of the window, from about 2.75rem on phones to between 5rem and 16rem on desktops. The five letters on 07 go higher): the largest type on its channel. Channel 01 has the only `h1`. The other channels about Juan Karlo and the two listings use `h2`. Each show and film uses `h3`.
- **Game title** (Recursive 800, 1): "Hi, I'm Juan Karlo de Guzman" on channel 01. The name is white on black, on one line on desktops and on two on phones. The menu beside it is in the same face at 700, from 1.1875rem to 2.25rem. Two pixel faces were dropped here, because Juan Karlo found the name and the menu hard to read in them. On channel 01, pixel lettering belongs inside the games.
- **Lead** (600, `--lead`, 1.18. From 1.375rem on phones to 3.5rem on a large monitor): the first line of a story. It says what the title is about, or the one thing to take away.
- **Body** (400, `--body`, 1.55): running text. It is 1.125rem on phones. On desktops it grows from 1.1875rem to 1.875rem, with the width and the height of the window.
- **Guide title** (400, `clamp(0.95rem, 2.4vw, 1.5rem)`, 1.4): tile lettering at the top of the guide.
- **Guide group** (700, 1.25rem, 1.3): the label over each list in the guide.
- **Readout** (400, 0.6875rem, 1.7): the channel number and name on the remote. This size is for the remote alone. On phones only the number keeps the tile lettering, at 0.625rem. The name is in Recursive (700, 0.8125rem), which is narrower, so nearly every name fits between the buttons.
- **Hint** (400, 0.8125rem, 1.2): "Open the guide" under the readout. At 23rem and below the channel name takes its line, and only screen readers get the hint.

The root size is the browser's own at every width. A desktop is read from farther away than a phone, so its text is larger. The height of the window is part of each `clamp()`, which keeps a channel inside a short laptop screen.

### Body text

Paragraphs stop at 62ch, and the columns usually stop them sooner. Copy is set left.

A channel may set running text in its own face when the subject calls for it. On 07 everything is in Garamond, because a brush would be too playful next to Scripture. Garamond has small letters, so `font-size-adjust` scales the plain lines up until they stand as tall as the text elsewhere. On 04, Andika sets the lesson of the day. Those faces keep basic Latin in their files. Hanken sets the titles on 03 and 24, and the lines under them are in Recursive. A decorative title face never sets a paragraph.

### Writing for people who scan

Most visitors scan. [Nielsen Norman Group](https://www.nngroup.com/articles/how-people-read-online/) has said so since 1997, and its eye-tracking studies still show it: many people jump from heading to heading and stop where a line catches them. So the title and the lead line have to make sense with nothing else read.

- The lead comes first and holds the point.
- Two to four short lines follow it. Each is its own paragraph with one idea, in one sentence or two very short ones.
- A line has at most 18 words. On a phone 375px wide it takes three rows or fewer.
- The connection to Juan Karlo goes before the plot. Cast lists, directors, and dates are the first to go, unless the line is about them.
- Bold stays with leads, labels, and names. Inside a sentence it isn't needed, because the line is already short.

Every channel says how its subject connects to Juan Karlo, in the lead or in the paragraph right after it. The story gets one line, only as much as that connection needs. Most channels end with a question or a small push for the visitor. The facts line at the bottom gives the network or the years.

### Named Rules

**The Real Lettering Rule.** A title uses its own logo when an openly licensed file exists. If not, it uses the open face closest to the lettering on its poster or title card, in that title's own colors. Look at the real poster before choosing. A face that only suits the mood is wrong.

**The Cut Letters Rule.** A face that sets only a title is cut to the letters of that title. Change the title, and its row in `scripts/fetch-fonts.py` has to change too. A test reads the font files and fails when a title has a letter that its file lacks.

**The Full Board Rule.** On a painted board every line is as wide as the board. When the words change, measure the line again. [Maintaining the site](docs/MAINTAINING.md#change-the-words-on-a-sign) has the code.

**The Same Name Rule.** A title keeps its lettering wherever it appears. On the TV on 08, Touch, The Newsroom, and All That have no logo, so each name wears the face from its own channel. The four elements on 37 share the face of that title.

**The Reuse Rule.** Two channels may use the same face when they are far apart and it does a different job. Hanken, Franklin, and Marcellus do this today.

## Layout

Every channel is at least 100svh tall. It may grow taller when its text needs the room.

**The World Rule.** Most channels are a `.world`: a `.scene` whose photograph fills the window and stays put, and `.words` in the same grid cell, on top of it. The picture runs to all four edges at every size. Nothing important sits as a small block in the center.

On a desktop `.words` is a grid of twelve columns with a gutter of `clamp(3rem, 5vw, 8rem)`. The title takes the top left and the text the bottom left, and the subject of the photograph keeps the right. `.right` mirrors that. A channel can set its own places: 10 and 17 lay the text in columns along the bottom, and 02 puts the facts on the right, on painted boards. On 29 the words are up in the sky and the title fills the ground.

On a phone the title starts at `--drop`, low enough that the picture is seen first. The words then scroll up over the picture on their own shade. Three channels turn that around: 22, 29, and 36 start with the title and end on the picture or the rest of the story.

`.hold` makes a channel 170svh tall on desktops and keeps the words still while the picture changes. Channels 09, 13, 14, 25, and 35 use it, and so do scenes on 03, 07, 28, 31, and 34. Inside a held scene, `.frames` stacks two photographs, and the second one fades in over the first. It switches off in windows less than 38rem high.

Channels 02, 31, 32, and 33 open on a sticky window inside a taller block, from 260 to 340svh tall. The block carries a named view timeline (`--street`, `--voyage`, `--fold`, `--descent`, `--pincer`), and every layer in the window has its own range on it. That is how one window holds a whole trip. Each block has a second part that scrolls past normally, so the visitor is never pinned for the length of a channel.

**The Clear View Rule.** When pictures have names, none of them covers another one or its name. The five snapshots on 04 stand in two straight columns, or one below the other on a phone. The gap is wide enough for their tilt, and they don't scroll at different speeds, because that pushed them over each other. Pictures that belong on top of each other are fine: the television on 08, the two halves of a comparison, and the before and after on 03.

**The Two Pictures Rule.** A scene shows two photographs at most. A scene is anything that stands still while its pictures take turns: a held window, a sideways strip, a sticky window. With three or more, each one is gone before a visitor has seen it. When a strip has more panels than pictures, the second panel gets the class `stays`: its photograph stops moving, and the words of the later panels slide across it. A test counts the pictures in every scene. Photographs that scroll by beside their own text, like the five solas, don't count, because the visitor sets their pace.

`.reel` pins a window and moves a row of full-width panels past it while the visitor scrolls down. Set the number of panels in `--panels`. TULIP has five, and the timeline on 03 has three. With reduced motion, or without scroll timelines, the panels stack.

Some channels split the window in two halves that both reach the edges: 08, 16, 24, 26, 30, the camps on 23, and the couch on 21. Those have no `.scene`.

The main breakpoint is 60rem. At 40rem and below, photographs switch to a portrait crop, and the remote stretches across the bottom of the screen. The guide changes from one column to three at 56rem.

The remote is fixed at the bottom right and covers whatever is behind it, so text on the right ends above it. Check the last line of text at 320px wide. Links and buttons carry `scroll-margin-bottom: 6rem`, so a visitor who moves with the Tab key never ends up on one behind the remote (WCAG 2.4.11). Don't use `scroll-padding` on the page for this: the scroll animations would measure from it and shift.

### The faith timeline

Channel 07 is the longest channel and gets the most care. It tells how God found Juan Karlo, and it never turns into a lesson about terms. Each part has a verse, which is God speaking to him, and a `.reply` under it, which is Juan Karlo answering in one line of gold. Keep that pair on every part, and explain a term only through what it did to him.

It opens on Rembrandt's prodigal son with his life verse, Psalm 27:10, and its last words in Hebrew. The Hebrew verb means to gather or take in, and the words "taken in" come back at each stop. Ephesians 2:8 follows in Greek over a papyrus from about the year 200, then a wrapped gift. The five solas have one photograph each. The road has four years on one line, and each year links to its stop: a dark church, candles, and a checklist for the Catholic childhood; the sea and a worship service for 2016; books, then friends with open Bibles, for the years around 2020; the stone Calvin in Geneva for 2022 to 2023, with the photograph pinned to its top edge so the heads stay in view.

After the 2020 stop come three scenes about predestination, double predestination, and free will. Their pictures come from creation: newborn stars, a newborn's hand, the moon, a river seen from a boat and then from above. Then the Synod of Dort, TULIP on a sideways strip with two photographs, and "Soli Deo gloria" over a page in Bach's own hand. The T is Rubens and Brueghel's garden of Eden, cropped at the waist. From the U on, a shepherd holds a lamb and stays in view behind the last four letters, because all four are about being held.

A Bible verse sits under the claim it supports, in the ESV, in quotation marks, with a link to the passage. Read the passage before you quote it. The verse has to say in its own context what the page says beside it. The years and the order come from PRODUCT.md. Do not add an event or a reason that Juan Karlo has not named.

### Adding a channel

1. Look at the channel before it and the one after it, in the table and on screen. Compare where the title sits, where the subject of the photograph sits, and how the text is held. If all three match a neighbor, change the layout first. Channels 12 and 14 both show a government building, but one is a room with the text on the left and the other is an exterior that turns to night with the text on the right.
2. Add an entry to `src/lib/channels.ts`. Its number, guide link, and listing row come from its place in that list. Give it a `short` name if the full one is too long for the readout on a phone.
3. Wrap the markup in `<Channel id="...">`, and give the heading the id `...-title`, because the section is labeled by it. Add the class `world`, a `.scene`, and a `.words`, and end the text with `<More id="..." />` for the facts line.
4. Look for an openly licensed logo and add it to `src/logos/` with its credit. Without one, follow the Real Lettering Rule, and check that no neighbor uses the same face. Add its row to `FACES` in `scripts/fetch-fonts.py` and its `@font-face` rule to `app/globals.css`.
5. Write the CSS in the stylesheet for its group. Set `--ground`, move the shade with `--scrim` if the subject is not on the right, and set `--focus` when phosphor would be hard to see.
6. Lay out the finished picture first and add motion afterward. Add any loop to the `.channel:not(.on)` selector in `app/globals.css`.
7. When the count of shows or films changes, update the copy that names the number and the grids that assume it. A new show also needs a photograph for the TV on 08, which is the channel's own photograph unless `preview` in `Shows.astro` names another. The last section of the guide is placed with a fixed negative margin.

## Elevation & Depth

There are no drop shadows. The set is flat and separated by a 2px line. Depth inside a channel comes from the photographs and from light. The phone light on 26 glows red, and one lamp finds the painting on 30. Those glows are `box-shadow` or a mask, and none of them lifts a card off the page.

The remote sits above the channels at `z-index: 10`. The guide is a modal `dialog` over a backdrop of `rgb(5 6 15 / 0.7)`.

## Shapes

The set uses a 6px radius on the remote and on the guide's close button. Everything inside the remote is square and divided by 2px lines.

Channels take their corners from the object they show. The town sign on 27 has the rounded corners of a real one. The stickers on 20 are soft. Photographs run to the edge and have square corners, except the prints, notes, and film frames that are objects themselves. The network buttons on 38 have 12px corners.

### Photographs

`Photo.astro` prints every photograph as AVIF in up to four widths, 640 to 2400 pixels, and one WebP file for browsers without AVIF. The AVIF quality is 46. Ten photographs of leaves, old paper, and water are at 36, and `Photo.astro` lists them. Pass a lower `quality` for stars, leaves, or engraved lines, which weigh the most and hide compression well: the engraving of the Synod of Dort on 07 is at 28, the motherboard on 05 and the city lights on 13 are at 34, and the star field on 31 and 36 is at 32. The source files are 1920 to 2560 pixels wide. When a moving photo needs a tint, the tint goes into the file, not into a CSS `filter`. Set `sizes` to the width the photo takes up, or the browser fetches a file that is too small and the picture looks soft. The component works out the phone's size from the last width in `sizes`, so a photo that takes half a phone screen gets a file for half a screen. Photographs load when the visitor gets near them. Only the three machines on the first screen take `eager`. Count the zoom in: a photo that a motion scales by 1.2 needs a file 1.2 times as wide. A wide photo that fills a phone screen takes the `tall` prop. Phones then get the middle of it, cropped three by four, so the picture stays sharp. When the subject sits off center, use `tall="left"` or `tall="right"`, and move `object-position` in the 40rem block of the stylesheet.

**The Real Photograph Rule.** Every channel after the first uses real photographs of real places and things. The picture is taken from the world of the title: a cave for Dark, a trestle for Stand by Me. Channels 03 and 07 also use old paintings, because no camera was there. It is never a still, a poster, or character art.

**The Real Cast Rule.** A show may be represented by its actors when a freely licensed photograph of them exists, as with Aang, Zuko, and Sokka on the TV on 08. The name under each is the character's. Don't use cosplayers, and don't alter the faces.

**The Say What It Is Rule.** The photograph has to match the words beside it. A Windows 95 paragraph needs a machine that runs Windows 95, and the picture for a show has to come from that show's world: Christmas lights for Stranger Things, an ice cream truck for Pete & Pete, a control room for The Newsroom. The pictures about Juan Karlo show a city, because he grew up in one. Look at the official poster and opening titles before choosing. Alt text names the real place or object, not the fictional one.

**The Credit Rule.** Every photograph and logo has an entry in its `credits.json`, and a test fails without one. Edits beyond resizing are listed there.

**The Cutout Rule.** An object without a background is a WebP with transparency: the chair and the jeepneys on 02, the black hole on 31, the top on 32. Use one only when it moves in front of or behind something else. License plates, route signs, and faces a reader could recognize are blurred.

### Logos

`Logo.astro` prints a title logo from `src/logos/`. A logo is used only when an openly licensed or public domain file exists. It may be recolored in one flat color, or lose its background, so it can be read on the photograph. Its shapes are never redesigned.

Use an SVG when there is one. A title can be 1,300 pixels wide on a desktop, twice that on a sharp screen, and a small PNG looks blurred there. Without an SVG, find the largest file and trace it. Interstellar (31), Jack (35), and Silicon Valley (17) were traced this way. The two Steve Jobs logos on 24 stay small PNG files, because they are shown small and a trace made them rougher. The Interstellar lettering comes from The Movie Database, since the file on Commons is only 720 pixels wide. The closing credits under channel 38 carry the copyright and trademark notices and link to the credits page.

The 01 sprites are character grids in `src/lib/sprites.ts`, painted at a whole-number scale so every pixel is the same size. They are original drawings of the six Family Computer games. The MS-DOS palace and The Sims house are drawn in `src/scripts/worlds.ts`.

## Components

### Remote

Black, plain, and always in the same place. It holds previous, readout, next, bottom, and pause. Buttons are at least 48px square with white 18px line icons.

- Hover: `#23263a`.
- Pressed: phosphor fill with a dark icon.
- Disabled: `#5b5f78` icon on the first or last channel.
- Focus: 3px phosphor outline, 3px away.
- Readout: channel number and name in tile lettering, cut with an ellipsis when too long. The button opens the guide.
- Bottom: an arrow that jumps to the last line of the closing credits. When the last credit comes on screen, the arrow turns over and the button jumps to the top. It stays that way while the visitor scrolls up, and turns back once they are at the top again. Its label changes with it, so it carries no `aria-pressed`. From 72rem up the word "Bottom" or "Top" stands beside the arrow, and the button keeps one width for both. The arrow has a shaft, which sets it apart from the chevrons for one channel. It has no line under it, because that reads as a download.
- Pause: carries `aria-pressed` and swaps its pause icon for a play icon.

### Guide

A dialog on the right, up to 72rem wide and the full height of the screen. Links are at least 44px tall and carry the channel number in phosphor. The current channel is filled with phosphor. It slides in from the right and leaves the same way. It closes from its button, the Escape key, a click on the backdrop, or a chosen link.

### Channel cuts

Each part of the set changes channel its own way, as a view transition. `cutTo()` in `remote.ts` picks the cut from the channel you go to.

| Cut | Channels | What it looks like |
| --- | --- | --- |
| Tube | 08 to 21, the shows | The old picture collapses to a line in 0.16s and the new one opens from it in 0.26s |
| Film | 22 to 37, the films | One frame is pulled out of the gate and the next one drops in |
| Camera | 01 to 07 and 38 | You walk through the old picture into the new one |

The film and camera cuts run backward when you go back. The remote stays out of every cut, and its readout rolls like a counter. A press within 600ms of the last one jumps with no cut, which prevents a string of flashes. The jump to the bottom and back uses the camera cut too. The page is more than a hundred screens long, and scrolling past all of it would load every picture and make some people dizzy.

### A button and cartridge menu

Channel 01 only. The A button is a 64px red circle with a 4px `#7c1210` border. It shrinks to 0.9 when pressed. The white letter measures 5.13:1 on the red. One press reaches every game on the machine that is on. The three machine buttons carry `aria-pressed`, and each one swaps the whole screen. The menu beside it is a numbered list in tile lettering, with a red pointer on hover and focus. The WELCOME sign is drawn in blocks three pixels wide on a phone and four on a desktop, and it never loses one.

### Listings and program

Channel 08 is one television. Its glass is a list of photographs that sits over the screen of a photographed set, and `src/scripts/lounge.ts` shows the one that belongs to the title under the pointer, the focus, or the middle of a phone screen. The titles are plain links, so the list works without the script. Channel 22 opens on a clapperboard drawn in CSS, and its list is a strip of film. `frame` in `Films.astro` names the photograph for each title. Both listings are plain links to channels, and they look different on purpose.

### Network buttons

Channel 38 only. Five black tiles, each with the whole mark at 3.5rem on phones and 4.5rem on desktops, and the network's name under it. The marks follow each company's brand guide: Facebook's white f in a blue circle, Instagram's glyph in its own gradient, Telegram's white plane on its blue gradient, and X and Threads in white. Nothing recolors, outlines, or crowds them, and at least half a mark of space separates the mark from the name. The outlines come from Simple Icons. They stand in one row on a desktop, and in rows of three and two on a phone. The handle is never written on the page. The closing credits below them name every owner.

### Closing credits

The footer reads like the end of a film: a role on the left, a name on the right. It holds the copyright line, the license of the code, the link to the photo credits, the ESV notice in the publisher's exact words, the owners of the games, shows, and films, and a line that none of them is involved.

## Motion

The visitor moves the picture by reading. Almost everything runs on native scroll-driven animation, which all major browsers support since Firefox 159 in 2026. There is no animation library, and nothing takes over the scroll.

### Depth

Every channel is a set you look into, and three things in it move at different speeds. The picture is furthest away: it arrives late, and on the way out it sinks into the dark while the next channel slides over it. The title is closer and the text is closest. Both rise into place from below, the text with the longest way to go, and on the way out they pull ahead of the picture. `app/motion.css` holds all of this and loads last, on top of what each channel already does. On a phone the text stays put, because a moving block of text costs about 10 MB of graphics memory for each channel. The title comes down from above there, so it never crosses the text.

- **The floor.** Nine photographs have a real floor: a street, a lawn, a railroad bridge, a field of canola. A second copy of the photograph, class `ground`, is cut at the horizon and hinged there, and it tips toward the visitor during the scroll. The hinge never moves, so there is no seam. Each channel sets its own `--horizon`. Below 60rem the copy is left out, which saves a full-size layer.
- **The air.** `src/scripts/air.ts` draws dust in a beam of light, spores over the woods on 09, embers above the campfire on 28, dust on 31, rain and snow on 32, and pixie dust on 36. Each scene has its own color, speed, and amount. All scenes share one clock at 30 frames a second. A scene that leaves the screen stops and gives its canvas memory back, one canvas holds at most half a million pixels, and a phone gets half as many specks.
- **The camera.** With a mouse, the picture leans up to 15 pixels away from the pointer, and things in front of it lean the other way. Prints in a list turn toward the pointer like a photo in the hand. The camera holds still while the page scrolls, and it catches up with the pointer by the clock, so it feels the same on a 60 Hz and a 120 Hz screen. `src/scripts/camera.ts` does all of this.
- **The titles.** A plain title comes up word by word from behind its own line, once. Logos keep the entrance their channel gives them.

### Signature motions

On top of the depth, each channel has one motion that comes from its title: the film is pulled through the gate on 18, the camera racks focus on 15, the letters are typed on 25 and brushed on 27. If the same move would suit any other channel, look for a better one.

Entrances ease with `--out` (`cubic-bezier(0.16, 1, 0.3, 1)`), and the film cut uses `--pull` (`cubic-bezier(0.7, 0, 0.18, 1)`). Motion that tracks the scroll evenly uses `--even`, which is `linear`. Animate `transform`, `translate`, `scale`, and `opacity`. `clip-path` is for small things such as handwriting, because it repaints.

Anything that runs on a clock takes its time from four values in `globals.css`. A new transition uses one of them, and a test fails when it brings its own.

| Token | Time | For |
| --- | --- | --- |
| `--quick` | 0.12s | The answer to a press or a pointer |
| `--swap` | 0.3s | A change of state, such as a highlight or a menu row |
| `--cut` | 0.5s | A change of channel, and the guide sliding in |
| `--glide` | 0.7s | Something with weight: a photograph, a word of a title |

The tube cut and the camera cut have two parts, an exit and a longer entrance, and both parts together take about half a second. Hover effects move the thing itself and never its neighbors.

### Stopping it

Parallax makes some people dizzy, so there are two ways to turn it off, as WCAG 2.3.3 asks. The pause button puts `.still` on the root element. That stops everything: the loops, the canvases, the depth, the camera, the channel cuts, and the signature motions. Each thing rests in its finished place. The exceptions carry something a visitor would miss. The two strips, `.reel-track` and `.film`, still slide, because they show one part at a time. Pictures that lie on top of each other still follow the scroll, but they only fade. With `prefers-reduced-motion: reduce`, none of this is applied, signature motions included, and the strips stack. Channels change with a plain jump, and on 01 each press of the A button shows its result as a still picture.

Loops run only on the channel being watched, which carries the class `on`. The canvas on 01 watches its own visibility and draws about 30 frames a second. It paints on a tiny canvas, one dot for each big pixel, and copies that to the screen once.

### Keeping it light

A phone has little memory for pictures, and a hot phone slows down. Safari on an iPhone closes a page that uses too much of it. These rules follow the web.dev guides on [animation](https://web.dev/articles/animations-guide) and [`content-visibility`](https://web.dev/articles/content-visibility).

- `src/scripts/ease.ts` puts `light` on the root element when a device has 3 GB of memory or less, asks for less data, or stutters while scrolling: 15 frames slower than 50 ms out of 90. `src/scripts/motion.ts` answers every script that asks whether it may move. The dust, the floor, the camera, and the moving text then stop. The pictures still travel, and nothing a visitor reads goes away.
- Every element that moves is a layer in graphics memory: its width times its height, times the square of the pixel density, times 4 bytes. A phone screen is about 12 MB. Count the layers before you add a full-screen one.

- A moving photo gets no `filter`, `mask`, or blend mode if there is another way. A gradient in the background color does the work of a mask. The few that are left are on 02, 08, 09, 32, 35, and 37. The dust on 31 fades out inside its own file. The frame around the dust doesn't clip it, or the soft edge would be cut into a hard line.
- A large picture is wiped in with `wipe-frame` on the frame and `wipe-back` on the picture. They move in opposite directions, so the picture seems to stand still. Give both the same timeline and range.
- A photograph that travels inside its frame is enlarged first. At `scale(s)` it can move by `(s - 1) / 2s` of its size before a bare edge shows: 9.6% at 1.24, and 6.5% at 1.15.
- `translate` and `transform` don't go in the rules of the same element. The build drops `translate` without a warning. Use `rotate` and `scale` beside it.
- `transform-origin` stays out of keyframes, since it takes the whole motion off the fast path.
- The browser skips channels that are off screen. A long jump draws them all once to learn their heights, and then they are skipped again.
- Lines that draw themselves are repainted at every step, so a phone gets 40 steps.
- A picture that is out of focus is blurred in its file. `porch.jpg` on 02 is 640 pixels wide and weighs 18 KB, and a phone has no blur to work out while it scrolls.
- The first screen waits for `globals.css` only. `channels.css` holds the other four stylesheets, and its `<link>` stands right after channel 01. Keep every rule that the first screen needs in `globals.css`.
- `will-change` isn't used. Each layer it makes costs memory for as long as it's there.

### Named Rules

**The Landing Rule.** The remote and the guide drop a visitor at the top of a channel. The title and the text have to be in place and readable there, so an entrance ends by `entry 100%`. While the channel fills the window, only the picture moves. Words may move again once the channel is on its way out.

**The Finished Picture Rule.** The CSS outside the motion query shows the finished state. Keyframes say where a thing comes from. A browser without scroll timelines, or a visitor who asked for less motion, then sees a complete picture.

**The Reading Time Rule.** Scrolling never swaps one word for another, because the visitor sets that speed and may flick past five of them. Words that take turns run on a clock and stay still for at least two seconds each. The Kindle on 06 is the exception: Juan Karlo asked for 1.5 seconds a page, each page has one or two words, and the pause button stops it. Pictures may follow the scroll, but give a change to a whole picture at least 120 pixels of it. Check this on a phone, where a channel is often barely taller than the screen.

**The Pause Rule.** The pause button stops whatever is new without being told, through one rule in `motion.css`. Add a class to its list of exceptions only when a visitor would lose content without the motion, and then let it fade and not travel. A loop also goes into the `.channel:not(.on)` selector in `globals.css`, so it rests while its channel is off screen. A script asks `motion.ts` before it moves something.

**The One Name Rule.** The page loads all the stylesheets together, so a `@keyframes` name belongs to one move on the whole page. With two, the later one wins without a warning. Moves that several channels share, such as `travel` and `push-in`, are at the end of `motion.css`. A test looks for doubles.

## Technical Notes

- Write easing as `var(--even)` or `var(--typed)` in any `animation` shorthand that uses a timeline. With a literal `linear` or `steps()`, the CSS minifier folds `animation-timeline` into the shorthand, and browsers reject the result.
- Set `animation-timeline` after the `animation` shorthand, because the shorthand resets it.
- Scroll motion sits in `@supports (animation-timeline: view()) and (animation-range: 0% 100%)`. Some browsers know timelines without ranges, and there every entrance would take the whole channel.
- Channels use `overflow: clip`. With `overflow: hidden` the channel becomes a scroll container, and view timelines inside it follow the channel in place of the page.
- Every `.world` carries the timeline `--world`. Things in its scene are sticky, so `view()` on them would never move. Refer to `--world` from them.
- Channels after the first have `content-visibility: auto`, which keeps the first load small. Their heights are guesses until they are drawn, and `globals.css` gives a closer guess for the six longest. A jump past the next channel puts `measured` on the root element. That lifts the rule, and the jump lands exactly. Its typefaces then load and can shift the page, so `land()` in `remote.ts` lands once more when they are ready.
- Keep `contain-intrinsic-size` and its `auto` out of any `.measured` selector. When an element loses `auto`, the browser forgets the height it measured. The page then shrinks back to the guesses after a jump, by about 40,000 pixels on a desktop, and the visitor ends up at the closing credits. `land()` also lands twice more after `measured` goes, for a browser that kept a guess. `pnpm test` checks the selectors.
- During a cut the old channel stays up for at most 250ms while the new photograph decodes. The first four pictures of the channels on either side load early. The dust and the camera start when the browser is idle, so they never hold up the first screen.
- Put `mix-blend-mode` on the element that is animated or positioned. On a child, it blends inside that element's own layer and shows a black box.
- Class names are global across `me.css`, `shows.css`, `films.css`, and `motion.css`. Search all four, plus `globals.css` and the classes that `air.ts` and `camera.ts` add, before adding a name. The same goes for keyframes, timeline names, and SVG ids.
- The Content Security Policy blocks inline styles, remote fonts, and `data:` fonts. It allows one outside address, the script of Cloudflare Web Analytics, and no frames. `assetsInlineLimit: 0` in `astro.config.mjs` keeps small fonts as files. Pass per-item values with classes, as `.turn-3` and `.at-2` do, and not with a `style` attribute.

## Do's and Don'ts

### Do:

- Do flood the screen with one committed ground, or with a split that is the idea of the channel.
- Do check every change at 1280 by 720, at a normal laptop window of about 1440 by 800, at 1920 by 1080, and on a phone. Both have to be good, and neither is a smaller copy of the other.
- Do let the photograph fill the window, and put large text on its quiet side.
- Do keep the remote, tile lettering, and channel cuts as they are on every channel.
- Do keep faith, Bible verses, and church words on channel 07. The film Angels & Demons may name places in its own story.
- Do connect every show, film, and machine to a fact about Juan Karlo from PRODUCT.md: his personality, how he thinks, or something he has lived through. A channel that only explains its subject isn't finished.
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
- Don't add a contact form. Channel 38 has social links only.
