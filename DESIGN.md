---
name: whoisjk.me
description: A personal field guide woven as one banig, where a square of dyed strip is also a pixel.
colors:
  straw: "#f0dc94"
  green: "#0b4a3a"
  magenta: "#b0124f"
  rose: "#f27a9b"
  marigold: "#f2b21b"
  indigo: "#1c2f6e"
  ink: "#14211c"
  white: "#ffffff"
  paper: "#fffaf0"
  error: "#8f0c3e"
  disabled: "#6a5d57"
typography:
  display:
    fontFamily: "Fredoka, ui-rounded, sans-serif"
    fontSize: "calc(var(--cell) * 4.6)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Fredoka, ui-rounded, sans-serif"
    fontSize: "clamp(2.25rem, 5.5vw, 4.25rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Fredoka, ui-rounded, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.08
  lead:
    fontFamily: "Atkinson Hyperlegible Next, sans-serif"
    fontSize: "clamp(1.25rem, 2vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Atkinson Hyperlegible Next, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Fredoka, ui-rounded, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.3
rounded:
  none: "0"
spacing:
  gutter: "clamp(1.25rem, 5vw, 5rem)"
  field: "clamp(4rem, 9vw, 8rem)"
  column-gap: "clamp(2rem, 6vw, 6rem)"
components:
  button-primary:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.6rem 1.4rem"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
  button-magenta:
    backgroundColor: "{colors.magenta}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "0.6rem 1.4rem"
    height: "48px"
  button-magenta-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  button-magenta-disabled:
    backgroundColor: "{colors.disabled}"
    textColor: "{colors.white}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.65rem 0.8rem"
    height: "48px"
  game-pad-button:
    backgroundColor: "{colors.green}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    height: "52px"
  game-pad-button-active:
    backgroundColor: "{colors.magenta}"
    textColor: "{colors.white}"
  site-header:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.ink}"
    padding: "0.25rem clamp(1.25rem, 5vw, 5rem)"
---

# Design System: whoisjk.me

## Overview

**Creative North Star: "The Banig"**

A banig is a handwoven palm mat from the Philippines. This site is built like one. Dyed strips cross over and under, whole-width fields of color follow each other down the page, and every picture is made from the same small square. That square is also a pixel, which is how the arcade games JK grew up on can live on the same mat as his faith.

The page is flat and saturated. Rounded Fredoka headings sit against hard square cells, and Atkinson Hyperlegible Next carries the reading. Each subject gets its own dye and its own address in the navigation. The weave stays quiet behind the words.

The source of truth is `app/globals.css` for tokens and layout, `src/lib/weave.ts` for the pictures, and `src/lib/mat-game.ts` with `src/scripts/mat-game.ts` for the playable mat. PRODUCT.md holds the purpose and the facts that may be published.

**Key Characteristics:**

- One cell size sets the mats, seams, pictures and game board at any viewport.
- Flat dyes laid as whole-width fields.
- Square corners everywhere. The letters are the only rounded thing.
- Pictures are woven from text maps. There are no photographs, icon sets or image files in the page.
- One entrance animation, in the hero.

## Colors

The dyes are strong and unshaded, as if each strip had been dipped once.

### Primary

- **Straw** (#f0dc94): the palest dye. It is the ground for About, Games and Contact, and the most common picture dye.
- **Leaf Green** (#0b4a3a): the ground for the hero, Systems, the footer and the game board.

### Secondary

- **Marigold** (#f2b21b): the header, the Teaching field, the main button in the hero, dates and small headings on indigo, and the moths.
- **Magenta** (#b0124f): the Strengths heading field, buttons on straw, selection, the text cursor and invalid field borders.
- **Indigo** (#1c2f6e): the ground for Faith and Details.

### Tertiary

- **Rose** (#f27a9b): a picture and strip dye. It colors the tulip, the hero tank, the paper pad, the strips through Strengths and the solid walls in the game. White text on rose is only 2.61:1, so rose never carries text.

### Neutral

- **Ink** (#14211c): text on straw, marigold and white. Also the default focus ring.
- **White** (#ffffff): text on green, magenta and indigo, and the game tank.
- **Paper** (#fffaf0): the inside of form fields only.
- **Deep Error** (#8f0c3e): error text on straw.
- **Disabled Brown** (#6a5d57): the submit button while a message is sending.

| Pair | Contrast |
| --- | --- |
| Ink on straw | 12.16:1 |
| Ink on marigold | 8.83:1 |
| White on green | 10.22:1 |
| White on magenta | 6.90:1 |
| White on indigo | 12.49:1 |
| Marigold on indigo | 6.64:1 |
| Deep Error on straw | 6.71:1 |

White, Paper, Deep Error and Disabled Brown are literal values in `app/globals.css`. The other colors are custom properties there.

The ratios above use the flat dyes. The weave darkens only the edges of each cell.

### Named Rules

**The Faith Mat Rule.** An indigo ground with marigold borders belongs to the faith mat. Details may use an indigo field with marigold headings, but no other panel gets the bordered treatment, and the game board stays green.

**The Tulip Rule.** The tulip belongs to the faith story, and the hero may introduce it. No game enemy may share its rose dye or its three-pointed outline.

**The Two Weaves Rule.** Use `--weave-light` (edges at 7% opacity) on straw and marigold, and `--weave-dark` (edges at 26%) on green, magenta and indigo. Text never sits on a stronger weave than these.

## Typography

**Display Font:** Fredoka, with `ui-rounded` and sans-serif fallbacks
**Body Font:** Atkinson Hyperlegible Next, with a sans-serif fallback

Fredoka is round, which suits JK's taste and softens the square cells. Atkinson Hyperlegible Next keeps similar letters apart in long text. Both are variable Latin subsets served from `app/fonts/` with `font-display: swap`. Remote fonts are ruled out by PRODUCT.md.

### Hierarchy

- **Display** (600, 4.6 cells, line height 1): the hero sentence. Below 960px it becomes `clamp(2.25rem, 7vw, 4rem)`.
- **Headline** (600, `clamp(2.25rem, 5.5vw, 4.25rem)`, 1.08): one `h2` per subject, at most 18ch wide.
- **Title** (600, `clamp(1.5rem, 2.6vw, 2rem)`, 1.08): subheadings. Faith titles grow to 3rem and strength names to 3.5rem.
- **Lead** (400, `clamp(1.25rem, 2vw, 1.5rem)`, 1.45): the first paragraph in About, Systems and Contact.
- **Body** (400, 1.125rem, 1.6): reading text, at most 62ch wide.
- **Label** (500, 1.125rem, 1.3): form labels and the game score. Facts and faith dates use the same weight at 1.375rem.

The Teaching headline is the largest `h2`, at 6.6 cells with a 6rem cap. It shares its field with two speech bubbles, so its width and minimum height are also set in cells.

Headings use balanced wrapping and paragraphs use pretty wrapping. Keep one `h1`.

## Layout

`--cell` is the unit behind the whole page. At 960px and wider it is one 96th of the viewport width or one 60th of the height left under the header, whichever is smaller, rounded down to a whole pixel and held between 9px and 24px. Below 960px the same idea uses a 44th of the width and an 84th of the height, held between 7px and 14px. Browsers without CSS `round()` get 14px.

| Element | Size in cells |
| --- | --- |
| Hero | 60 tall. Below 960px the mat is 51 tall and the text follows it. |
| Seam between fields | 2 tall |
| Faith mat | 32 wide. Below 960px it fills the column, rounded down to whole cells. |
| Game board | 33 by 42, with 3 cells to a game square |
| Pictures | a text map from `weave.ts`, multiplied by a whole number |

Text runs in a centered wrap with a maximum width of 90rem and a gutter of `clamp(1.25rem, 5vw, 5rem)`. Most fields use a 5 to 7 column split. Vertical padding is `clamp(4rem, 9vw, 8rem)`, plus the seam at the top.

Pictures in the hero, Teaching and Details are placed by cell. `--mat-right` rounds the viewport width down to a whole cell, and pictures on the right count back from it.

### Breakpoints

- 1280px and wider: the full layout, including the pen in Details.
- 960px to 1279px: two columns, with the pen hidden to leave room for the heading and pad.
- Below 960px: one column. The header stops being sticky, the faith mat runs behind both pictures and text, and the learning steps form two columns.
- 384px and below: the learning steps form one column and the game controls use smaller text.

Reflow must hold at 320 CSS pixels with no horizontal scrolling. At 320 by 640 the hero button starts below the first screen, which is a known limit.

### Named Rules

**The One Cell Rule.** Every mat, seam, picture and game piece is a whole number of `--cell`. A picture may double, triple or quadruple. It never scales by a fraction.

## Elevation & Depth

There are no shadows, blurs, gradients that shade, or raised cards. Depth comes from the weave: thin dark edges run down one cell and across the next, so strips seem to pass over and under. Picture cells carry a clearer edge (32% opacity) than the field behind them. In the hero, one weave covers the mat and all its pictures.

In Strengths, a rose strip shows at one position in odd rows and at another in even rows. That is the over and under pattern at a larger scale. The offset learning steps in Systems follow the same idea, with alternate panels set two cells lower on wide screens.

## Shapes

Corners are square (0 radius) on buttons, fields, panels and pictures. The square cell is the only shape used to draw. A round window or a flower is built from steps, never smooth curves.

Pictures are text maps in `src/lib/weave.ts`: `#` is a filled cell and `.` is empty. `Picture.astro` turns a map into one SVG path in one dye and draws the strip edges over it. A picture that needs two dyes is made of two maps on the same grid, as the pen and its cap are.

Form fields have a 2px ink border. The favicon repeats the woven JK in straw on green with marigold bands.

## Components

### Buttons

Buttons are flat dyed blocks at least 48px tall, with Fredoka at 600 and padding of `0.6rem 1.4rem`.

- The hero button is marigold with ink text. It turns white on hover.
- Buttons on straw are magenta with white text. They turn ink on hover.
- A pressed button moves down 2px. Reduced motion removes the move.
- Focus is a 3px outline with a 3px offset, in ink on light fields and white on dark ones. New dark fields with controls must set `--focus` to white.
- While sending, the submit button is disabled brown and reads "Sending…".

### Navigation

The header is a marigold bar with the name and eight plain links, one for each subject. Links are at least 44px tall. Hover and the current subject get a 3px underline, and the script sets `aria-current="location"` from the section crossing the middle of the window.

The header sticks from 960px up. On smaller screens it scrolls away and its links wrap onto more rows, so every subject stays visible without a menu button or a sideways rail. A skip link comes first in the tab order.

### Fields and Seams

A field is a whole-width section in one dye with the right weave on top. Its first two cell rows are a checker of its own color and the field above it, set with `--field` and `--before`. When fields are reordered, update `--before` too. The strength rows and footer join their neighbors without a seam.

### Woven Pictures

Use `<Picture>` with an `id` unique on the page, a map name, a dye and a whole-number scale. Pictures are decorative and carry `aria-hidden="true"`, so nearby text must say anything the visitor needs. A new final width needs a matching `.cols-N` class.

### Faith Mat

Four entries share one mat, in the order the story happened: a round window, a seedling, an open book and a tulip. The marigold borders alternate cell by cell and run unbroken past all four. Each entry has a title, a marigold date below it and plain text that explains the picture.

### Playable Mat

The board is 11 by 14 game squares on green. Solid walls are rose, breakable walls and seeds are straw, moths are marigold, and the tank and its shot are white. After a hit, the tank stands on a steady magenta square for 20 game ticks.

The game waits for Play. Arrow keys move, Space fires and Escape pauses while the board has focus. Five labeled buttons do the same moves for touch, mouse and assistive technology. It pauses when the tab is hidden or the board leaves the screen, and it resumes only when the visitor asks. A status line reports play, pauses, hits and the result in words. A note says the game needs JavaScript when it is off.

### Form

Labels sit above square cream fields with an ink border. Required fields are marked with an asterisk that is explained at the top, and optional fields say so in the label. Fields are at least 48px tall. An invalid field gets a magenta border after the visitor has used it, along with the browser's own validation message.

Status text appears below the button in a polite live region. It reports the security check, sending, success and failure in words as well as color. The form is marked busy while it sends, and focus moves to the result. A note replaces the security check when JavaScript is off, because the form cannot send without it.

### Motion

The hero mat weaves itself in once, from top to bottom, in 30 steps over 1 second. The hero text is readable from the start. Anchor links scroll smoothly. With `prefers-reduced-motion: reduce`, the weaving, smooth scrolling and button movement are off.

Nothing on the page loops on its own or flashes. The game moves only after Play is pressed, including under reduced motion.

## Do's and Don'ts

### Do:

- **Do** size new mats, seams and pictures in whole `--cell` units.
- **Do** draw a new picture as a text map in `weave.ts` and give it one dye.
- **Do** put ink on straw and marigold, and white on green, magenta and indigo.
- **Do** write public copy in first person and American English, with short sentences and concrete details.
- **Do** keep every primary control at least 44px tall and usable from the keyboard.
- **Do** say in words anything that a color or picture also signals.
- **Do** keep fonts, styles and pictures on the same origin. The Content Security Policy blocks inline scripts and style elements.
- **Do** check 320, 390, 768, 960, 1280 and 1440px widths after a layout change, with reduced motion and keyboard focus.

### Don't:

- **Don't** use the tulip, its rose dye or its three-pointed outline for a game enemy, and don't let play make a joke of the faith story.
- **Don't** put marigold borders on another indigo panel. That pairing marks the faith mat.
- **Don't** scale a picture by a fraction or draw one with smooth curves.
- **Don't** add shadows, blur, glow, rounded corners or shaded gradients.
- **Don't** set text on rose or across the rose strips in Strengths.
- **Don't** make anything flash, start the game by itself or hide text until an animation ends.
- **Don't** use em dashes or en dashes, résumé language or sales language in public copy.
- **Don't** publish an age or birth year, a city or street, an email address or `mailto:` link, health or family care details, or unverified credentials. The Philippines, November 21, Scorpio and Dragon are allowed.
- **Don't** invent facts, scripture choices, childhood memories or reasons for a change of conviction.
