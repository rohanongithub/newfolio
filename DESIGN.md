---
name: rohandev
description: A sketchbook that ships. Warm paper, espresso ink, one cobalt accent, the owner's own Procreate doodles, and sharp-cornered photographs laid out like a studio portfolio.
colors:
  paper: "hsl(38 48% 95.5%)"
  paper-card: "hsl(40 52% 98.5%)"
  espresso-ink: "hsl(26 28% 9%)"
  warm-gray: "hsl(30 7% 40%)"
  linen: "hsl(35 32% 90%)"
  hairline: "hsl(33 22% 83%)"
  pencil: "hsl(30 8% 56%)"
  cobalt: "hsl(232 91% 55%)"
  on-cobalt: "hsl(0 0% 100%)"
  espresso: "hsl(24 36% 12%)"
  espresso-cream: "hsl(40 42% 94%)"
  espresso-mute: "hsl(36 18% 70%)"
  espresso-link: "hsl(230 100% 84%)"
  butter: "hsl(44 96% 68%)"
typography:
  display:
    fontFamily: "Gambetta, ui-serif, Georgia, serif"
    fontSize: "clamp(2.92rem, 6vw, 5.16rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  greeting:
    fontFamily: "Gambetta, ui-serif, Georgia, serif"
    fontSize: "clamp(1.85rem, 3.2cqw + 0.4rem, 3.4rem)"
    fontWeight: 400
    lineHeight: 1.16
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Gambetta, ui-serif, Georgia, serif"
    fontSize: "clamp(1.9rem, 2.4vw + 0.2rem, 2.9rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Gambetta, ui-serif, Georgia, serif"
    fontSize: "clamp(1.15rem, 1.35vw, 1.6rem)"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1rem, 1.12vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.8
    letterSpacing: "0.01em"
    fontFeature: "'ss01', 'cv11'"
  caption-meta:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(0.85rem, 1.1vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.01em"
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1
  meta:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1rem
    fontFeature: "'tnum'"
rounded:
  painting: "3px"
  photo: "6px"
  pill: "999px"
spacing:
  page-x: "5.4vw"
  column-gap: "1.4vw"
  strip-gap: "0.7vw"
  about-column: "39.2vw"
  prose: "42rem"
  container: "72rem"
components:
  button-primary:
    backgroundColor: "{colors.espresso-ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
  icon-button:
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.pill}"
    size: "40px"
  icon-button-hover:
    backgroundColor: "{colors.linen}"
  work-card-photo:
    backgroundColor: "{colors.linen}"
    rounded: "{rounded.photo}"
  painting-tile:
    backgroundColor: "{colors.linen}"
    rounded: "{rounded.painting}"
  project-pill:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.espresso-cream}"
    rounded: "{rounded.pill}"
    padding: "9px 15px"
  cursor-dot:
    backgroundColor: "{colors.espresso-ink}"
    rounded: "{rounded.pill}"
    size: "14px"
  cursor-label:
    backgroundColor: "{colors.espresso-ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 17px"
    height: "40px"
  footer:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.espresso-cream}"
  footer-tag:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.espresso-cream}"
    rounded: "{rounded.pill}"
    padding: "7px 16px"
---

# Design System: rohandev

## Overview

**Creative North Star: "The Sketchbook That Ships"**

The site reads like Rohan's own drawing pad laid out as a studio portfolio. A warm paper ground carries espresso ink. The greeting sits in a soft serif inside a scatter of the owner's own Procreate doodles (hearts, sparkles, loops, a cloud, a plane), with his hand-drawn horizon of a cat and a guy at a laptop beneath it. The wordmark and the About portrait are his drawings too. Every drawing is a transparent PNG export, never a coded shape, so the hand in them is real rather than imitated.

The layout follows a quiet gallery logic: wide side margins, a two-column masonry of photographs with sharp 6px corners, captions left and meta right, a strip of paintings at their natural proportions, and an About page that is one narrow centred column. Density is low and type is large; colour is restrained to paper, ink, warm gray and one cobalt accent for links and focus. The page closes on a curved espresso footer with a serif invitation and tags you can pick up and throw. A round custom cursor (mouse and trackpad only) is the one constant companion: it swells over links and becomes a "View project" pill over cards.

The site is light only. It replaces the earlier candidate-record look (cobalt band, hairline panels, stage rail), the black bento with pixel fonts, and the previous coded-SVG sketchbook (rounded 22px photos, sketch windows pinned to photos, the How I build section, the floating call to action and the dark theme); none of those return.

**Key Characteristics:**
- Warm paper ground, espresso ink, light only.
- The owner's own drawings, as transparent PNGs, for every doodle, the wordmark, the horizon and the portrait.
- Gambetta speaks; Hanken Grotesk works; JetBrains Mono only stamps the footer meta and the stamp ring.
- Photographs are sharp-cornered (6px), paintings sharper (3px); pills are only for buttons, tags and the cursor label.
- Wide 5.4vw side margins and a two-column wide/tall masonry.
- Cobalt is the single accent for links, focus and selection.

## Colors

A paper-and-espresso palette with one cobalt accent; the drawings carry their own colour.

### Primary
- **Cobalt Ink** (cobalt): text links in project write-ups and the "All work" back link (with a faint drawn cobalt underline), the focus ring, text selection, the skip link, and the hover state of the ink pill. Its tile colour is also the favicon's.

### Secondary
- **Espresso Field** (espresso): the footer, the touch-device "View project" pill on cards. Its text set is **Espresso Cream** (espresso-cream) for type and the cursor on the footer, **Espresso Mute** (espresso-mute) for secondary copy, mono meta and the stamp, and **Pale Cobalt** (espresso-link) for links on the field.

### Tertiary
- **Butter** (butter): the star in the footer stamp, the phone menu star, and the key node in project diagrams. Nothing else.

### Neutral
- **Paper** (paper): the page ground everywhere, and the cursor's text.
- **Paper Card** (paper-card): the table-of-contents sheet and code blocks on project pages.
- **Espresso Ink** (espresso-ink): all body and heading type, the primary pill, the cursor dot, and the line colour in project diagrams.
- **Warm Gray** (warm-gray): the second line of the greeting, the strip heading's lead, About body copy, card meta, inactive nav, dates.
- **Linen** (linen): placeholders under photos and paintings, icon-button hover.
- **Hairline** (hairline): rules between About rows and above the project facts.
- **Pencil** (pencil): the dashed sheet border (at 55%), the scrollbar thumb.

### Named Rules
**The One Accent Rule.** Cobalt means "act here" and nothing else: links, focus, selection. It never fills a section, a card, or a decorative shape.

**The Drawings Bring Their Own Colour Rule.** Colour beyond paper, ink and cobalt comes from the owner's Procreate exports and paintings. Interface chrome does not add new hues to compete with them; butter is the only interface fill and it stays a small accent inside a drawn shape.

**The Warm Grade Rule.** The project page cover gets a warm multiply wash (hsl(32 70% 52% / 0.14)) so photographs sit inside the paper palette.

## Typography

**Display Font:** Gambetta 400, 500 and italic, Indian Type Foundry via Fontshare, ITF Free Font License (with ui-serif, Georgia)
**Body Font:** Hanken Grotesk, variable (with the system sans stack), features ss01 and cv11 on
**Label/Mono Font:** JetBrains Mono, variable (with the system mono stack)

**Character:** A soft, slightly literary serif at weight 400 carries every statement, heading and caption; a clean warm grotesk does the reading and the meta underneath. Mono is a rubber stamp, not a voice.

### Hierarchy
- **Display** (400, 2.92rem to 5.16rem, 0.95): project page titles; the footer closer (2.49rem to 3.85rem, 0.98) and the 404 title sit in the same register.
- **Greeting** (400, clamp 1.85rem to 3.4rem scaled to the hero box, 1.16): the home greeting only; first line ink, second in warm gray.
- **Headline** (400, clamp 1.9rem to 2.9rem, 1.15): the About opening line, "My Work", the paintings strip heading (1.75rem to 2.75rem, 1.22), "Keep reading".
- **Title** (400, clamp 1.15rem to 1.6rem, 1.3): work card captions (held to 22em), Keep reading captions, the 404 link rows.
- **Body** (400 grotesk, clamp 1rem to 1.25rem, 1.8, warm gray): About paragraphs and experience details; project write-ups use a 42rem prose column.
- **Caption meta** (400 grotesk, clamp 0.85rem to 1.25rem, warm gray): the right-hand meta on work cards (project name, role, year), About row roles and dates, the "View all" link.
- **Label** (600, 0.875rem): pill text, About row org names (1.02rem to 1.35rem).
- **Meta** (400 mono, 0.75rem, tabular numerals): the footer copyright and link-column labels, and the rotating stamp text. Nothing else.

### Named Rules
**The Two-Ink Headline Rule.** Serif statements split into ink and warm gray: the greeting's first line in ink, the rest gray; the strip heading gray with its last words in ink. Hierarchy happens inside the line instead of through extra labels.

**The Italic Turn Rule.** Italic Gambetta marks the turned phrase or the current thing: the second line of the footer closer, the active link in the phone menu. It is never used for body text.

**The Mono Is A Stamp Rule.** JetBrains Mono is for the footer meta and the stamp only. It never sets a headline, a button, card meta, or a label above a headline.

## Layout

Pages run edge to edge inside wide side margins of 5.4vw (never under 1.25rem, notch-safe). On Home the hero is a box the width of the horizon drawing (70.6vw, up to 1180px, aspect 1413/790); every doodle is placed by percentage of that box and sized in container units, so the arrangement scales as one piece. The greeting is centred at about 52% height with the ink pill and status beside it, and the horizon sits along the bottom. Tablets widen the box to 88vw; phones drop the scattered doodles and keep the greeting and horizon.

Work is a two-column masonry from 640px with a 1.4vw column gap: each column alternates a wide frame (878/448) and a tall frame (878/660), offset so the columns stagger. Phones collapse to one column in project order. A large gap (6rem to 11rem) leads to the paintings strip: a heading left and a "View all" link right, then a sideways-scrolling row of paintings at natural aspect (15rem to 32rem tall, 0.7vw gaps, snap to start, the 5.4vw margin kept as scroll padding).

About is one centred column (39.2vw, up to 46rem; 84vw below 1024px): the portrait drawing, the serif heading, gray body, then "My Work" and Education as rows split by hairlines. Project pages keep a 72rem container for the header and cover and a three-track grid with a 42rem prose column and the table of contents beside it.

Breakpoints follow Tailwind: 640px (two columns, desktop nav, doodles appear), 1024px (hero box and About column narrow to their desktop widths).

## Elevation & Depth

Flat. Content sits on paper and is separated by space and hairlines; there are no card shadows anywhere in the flow. Depth comes from the photographs themselves, the doodles' slow motion, and the cursor hovering above everything. The only cast shadow is on the Easel, where paintings slide over the room's title and throw a long warm shade (room-shade) onto the wall.

### Named Rules
**The Flat Page Rule.** No surface on the page gets a box shadow. If something must read as above, it moves (pop, rock, scale) rather than lifts.

## Shapes

Sharp and quiet. Photographs and the project cover take 6px corners, paintings 3px, the table-of-contents sheet and focus ring 6px. Nothing in the layout is generously rounded. Full pills are reserved for things you press or pick up: the ink button, icon buttons, the footer tags, the touch "View project" pill and the cursor label. The footer opens with a wide elliptical arc rising out of the espresso field, so every page ends on a curve.

The hand shows in the drawings, not the boxes: each doodle carries its own tilt (up to about 12 degrees) and rocks gently on its own rhythm. Interface shapes stay straight.

### Named Rules
**The Six Pixel Rule.** Containers, photographs and sheets use 6px corners or less. A pill is a control, never a card.

**The Owner's Hand Rule.** Every drawing on the site (doodles, wordmark, horizon, portrait, and any new illustration) is the owner's own Procreate export saved as a transparent PNG. Do not redraw them as SVG, trace them, or fill gaps with generated or stock illustration.

## Components

### Buttons
An ink pill that squashes when pressed.
- **Shape:** full pill, 44px tall, 20px side padding.
- **Primary:** espresso-ink fill with paper text, label weight ("Let's chat" in the hero).
- **Hover / Focus:** turns cobalt with white text over 250ms. Pressing squashes it to scale(0.94, 0.9) in 90ms and it springs back on a 380ms overshoot curve. Focus is the global 2px cobalt ring at 3px offset with 6px corners.
- **Icon button:** a 40px round target with no fill at rest, linen on hover, squash to 0.9 on press (the phone menu open and close buttons).

### Work Card
A sharp-cornered photograph (6px) in a wide or tall frame over a linen placeholder, then a caption row: the serif caption on the left and grotesk meta (project name, role, year) in warm gray on the right; the row stacks below 520px. With a mouse the photo scales to 1.04 over 1100ms and the cursor carries the "View project" label. On touch an espresso "View project" pill with a drawn arrow sits in the top-right corner; it also appears on keyboard focus.

### Paintings Strip
The owner's paintings at their natural aspect, 3px corners, linen behind, in a sideways scroller that snaps to each piece. Hover scales a painting to 1.03 over 900ms; every tile opens the Easel and shows "View easel" on the cursor. A plain "View all" text link in warm gray sits at the heading's right edge and turns ink on hover.

### Cursor
A 14px espresso-ink dot that trails the pointer (mouse and trackpad only; touch never sees it, and text fields keep the text cursor). Over links, buttons, summaries, tags and doodles it swells to a 42px ring (ink at 14% with a 1.5px ink inset line). Over anything labelled it becomes a 40px pill with the label and a drawn arrow ("View project", "View easel"). Size changes ease over 320ms; it squashes to 0.82 on press; on the espresso footer it turns cream. Under reduced motion it follows without lag. The Easel keeps the system pointer.

### Hero Doodles
About two dozen of the owner's doodles placed around the greeting. They pop in one after another (700ms, 45ms apart, from 0.7 scale), then rock gently forever, each on its own 2.6 to 4s cycle and offset. Hovering a doodle makes it shake faster (420ms, 9 degrees, slight scale up). They are decorative (hidden from assistive tech) and hidden on phones.

### About Rows
Rows split by hairlines: org in label weight, role in warm gray below, dates in warm gray on the right, and a two-stroke plus that turns 90 degrees on hover and rotates to a cross (135 degrees, spring curve, 450ms) as the row opens with a 500ms height transition. A small uppercase "Education" label separates the school rows from the work rows.

### Navigation
- **Style:** the handwritten "rohan" wordmark (a PNG) centred, Work and Easel to the left, About and Resume to the right, spaced in vw so the bar scales with the window (0.95rem to 1.4rem); inactive links warm gray, ink on hover and when current.
- **Mobile:** a two-stroke drawn menu icon opens a full-screen paper sheet that grows as a circle from the button; links are huge serif words that rise in with a slight tilt, the current one in italic ink, with a butter star in the corner.

### Footer
A curved espresso field: arc top, a large two-line serif closer (second line italic) with five outlined cream tags around it that can be dragged and thrown and spring home, a short invitation with pale-cobalt links, then the cream wordmark, mono-labelled link columns, and a slowly turning ring stamp with a butter star.

## Do's and Don'ts

### Do:
- **Do** use the owner's own Procreate exports (transparent PNG in `src/assets/doodles/`) for any doodle, mark or illustration.
- **Do** keep side margins at 5.4vw and lay work out as the two-column wide (878/448) and tall (878/660) masonry.
- **Do** keep containers and photographs at 6px corners or less (3px for paintings).
- **Do** set statements in Gambetta at 400 and split them into ink and warm gray, with italic for the turned phrase.
- **Do** give clickable regions a `data-cursor` label when the cursor should name the action.
- **Do** gate hover effects to `(hover: hover)` and give every new animation a reduced-motion path.

### Don't:
- **Don't** add a dark theme, a theme toggle, or any `.dark` token; the site is light only.
- **Don't** use cobalt for anything but links, focus and selection.
- **Don't** round cards or photos past 6px, or use a pill shape for anything that is not a button, tag or the cursor label.
- **Don't** add box shadows to anything in the page flow, and never use hard-offset shadows.
- **Don't** draw doodles or illustrations as coded SVG, and don't pin sketch windows or other overlays onto photographs.
- **Don't** use JetBrains Mono for headlines, buttons, card meta, or labels above headlines.
- **Don't** bring back the floating call to action, back-to-top, the Claim Yours card, or the How I build section.
- **Don't** bring back the candidate-record devices (cobalt band, hairline panels, stage rail) or the black bento and pixel fonts.
- **Don't** use emojis or em dashes anywhere (owner rule).
