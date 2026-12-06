# CLAUDE.md

Personal portfolio for Rohan (`rohandev`). Astro 5 (static) + React 18 islands + Tailwind 3 + shadcn/ui, forked from the astro-erudite template. Branch `f/restyled` held the earlier redesign (candidate record); branch `inspo` holds the current sketchbook redesign (inspired by belleduffner.com and diabrowser.com); `main` is the base.

## Commands

- `npm run dev`: dev server on port 1234 (host enabled, dev toolbar off).
- `npm run build`: `astro check && astro build`. Must pass before finishing any change.
- `npm run preview`: serve the built `dist/`.
- `npm run prettier`: format (no semicolons, single quotes; astro, tailwind, and organize-imports plugins).

## Layout

- `src/pages/`: `index.astro` (doodle hero, two-column project masonry, paintings ticker that drifts left at about 60px/s like Belle's, a third of that on hover, paused off screen, half speed under reduced motion; only a mouse slows it), `about.astro` (portrait, first-person bio, "My Work" and "Education" rows from the `experience` collection), `404.astro`, `easel.astro` (the art gallery), `projects/[id].astro`, plus the `robots.txt.ts` endpoint. There is no blog, tags, authors or RSS route (removed at the owner's request). Layouts copy belleduffner.com closely at the owner's request (side margins `.page-x` = 5.4vw, Belle's hero composition, masonry, strip and About column).
- `src/layouts/Layout.astro`: shell (Head, Header, main, Footer).
- `src/components/`: `.astro` components, React islands (pagination, avatar), and shadcn primitives in `ui/`. Site chrome: `Header` (centered handwritten wordmark, two links each side, full-screen phone menu), `Footer` (curved espresso footer with draggable tags and a rotating stamp), `Wordmark` (the owner's handwritten "rohan" PNG, `variant="cream"` on the footer), `home/DoodleHero`, `WorkCard` (`shape` wide or tall for the masonry), `Cursor`.
- `src/content/`: collections `authors`, `projects`, `art`, `experience` (jobs and schooling from the resume; dates exactly as on the resume). Schemas in `src/content.config.ts`.
- `src/consts.ts`: `SITE`, `PROFILE`, `NAV_LINKS`, `SOCIAL_LINKS`. Change site-wide copy and links here. `SITE.NUM_WORKS_ON_HOMEPAGE` is 4 (every project shows on Home); `HERO` holds the owner's chosen greeting.
- `src/lib/`: `utils.ts` (`cn()`), `works.ts` (`getWorks()`: the projects collection in `order`), `art.ts`, `server-utils.ts`. `src/assets/doodles/`: the owner's own Procreate drawings cut out to transparent PNGs (doodles, `wordmark`, `wordmark-cream`, `horizon` with the cat and the laptop guy, `portrait`). Positions live in `SPOTS` in `DoodleHero.astro` (% of the hero box); swap a drawing by replacing its PNG with the same name. Never use Belle's own art.
- `src/styles/global.css` and `tailwind.config.ts`: design tokens (HSL CSS variables in `:root`) and component classes (`.btn`, `.page-x`, `.serif`, `.meta`, `.ink-link`, `.inked`). `public/fonts/` holds the self-hosted fonts (Gambetta regular, medium and italic for display, Fontshare, ITF Free Font License; Hanken Grotesk for body and JetBrains Mono for meta, both OFL). Palette: paper cream ground, espresso ink, cobalt as the single accent, espresso footer. Corners stay sharp (6px or less on photos and panels; pills only for buttons and tags).
- Light mode only (owner's request): no theme toggle, `color-scheme: light only`, no `.dark` styles.
- Header: on tablets and desktop it is not sticky and shrinks and fades as the page scrolls (CSS scroll-driven animation in `Header.astro`, skipped under reduced motion); on phones it is pinned to the top on a solid background (no border); its menu is a cream panel that drops from under the bar with right-aligned links, like Belle's, and the two-line button folds into a cross.
- "Let's chat" and "Send a Message" use `MAILTO`, which opens a pre-filled email (subject and a short template) to the owner.
- Easel (art gallery, nav label "Easel", route `/easel`): one file per piece in `src/content/art/` (`title`, `year`, `medium`, `image` from `src/assets/art/`, `alt`, `order`, optional `note`, `timelapse`); `getArt()` is `src/lib/art.ts`. Laid out like Belle's Craft page (`components/easel/Polaroids.astro`): white polaroid cards in two staggered columns, each slightly tilted and swaying a little with scroll, title and medium under the picture. A card opens the full-screen viewer (`Lightbox.astro` + `src/lib/easel/lightbox.ts`, GSAP loaded only on this route). The page uses `<Layout bare>`, which swaps the big footer for `MiniFooter` (a handwritten "- rohan" sign-off and one small link row). The 11 pieces are the owner's real Procreate exports (titles are the owner's own file names; `year` is optional and not set yet, ask before inventing one). Keep exports under ~25MB; `cherries.jpg` is the only non-PNG.
- GSAP skills from `greensock/gsap-skills` are installed under `.claude/skills/`; follow them for any GSAP work. Never `await` a tween directly (it is thenable and can hang); wrap it in a Promise.
- There is no blog. Do not re-add `/blog`, tags, authors or RSS unless asked.
- Homepage layout: the doodle hero fills the first screen; project cards sit in a two-column grid with the right column lower (one column on phones). Content blocks marked `data-rise` reveal on scroll (visible without JS and under reduced motion).
- Motion: shared tokens (`--ease-out-expo`, `--ease-reveal`, `--dur-*`) are in `:root`. Hero doodles pop in, then rock gently on their own rhythms (`jitter`) and shake on hover; phones hide them, like Belle's site, and keep the horizon. Content marked `data-rise` reveals on scroll. New JS animation must check `matchMedia('(prefers-reduced-motion: reduce)')`, since the global CSS clamp does not stop Web Animations API calls.
- Icons: `lucide:` for UI, `simple-icons:` (monochrome, `currentColor`) for the Stack tiles, via `astro-icon`.
- Import alias: `@/*` maps to `src/*`.

## Gotchas

- Claim Yours (the visitor card) was removed at the owner's request, along with `src/lib/visitor-card/` and `CARD`.
- Custom cursor (`Cursor.astro`, mouse and trackpad only, not on `/easel`): a round dot that swells over links and turns into a pill over anything with `data-cursor="Label"` (project cards use "View project"). Touch devices keep the corner pill on the cards.

- The crab and the GitHub activity panel were removed in the `inspo` redesign at the owner's request (a small crab doodle remains in the hero).
- Share cards: `npm run og` regenerates one 1200x630 card per project into `public/static/og/<id>.png`, plus `public/static/twitter-card.png` and `public/static/1200x630.png` (needs local Chrome; set `CHROME_PATH` if not found). They use the wordmark and doodles from `src/assets/doodles/`. Project pages use their card when the file exists, otherwise the site card. Run it after adding or editing a project and commit the PNGs. The home card is `public/static/twitter-card.png`.
- Browser-surface details: text selection on `.bg-band` is white; `.row-link` focus rings are drawn inset (rows sit in `overflow-hidden` panels); all hover styles are gated to `(hover: hover)` (`future.hoverOnlyWhenSupported` plus hand-written rules), so taps do not stick.
- `src/styles/katex.css` imports a stylesheet from a third-party CDN on every page although no page contains math; load it only where math appears if this is cleaned up.
- `astro.config.ts` `site` and `SITE.SITEURL` are `https://rohandev.online` (a GoDaddy domain pointed at the Vercel deployment; the project's `rohandev.vercel.app` Vercel subdomain still resolves and Vercel redirects it to the custom domain). Confirmed by the owner as the production domain.
- The Works intro copy (now above the project grid on Home) and the author bio are the owner's own words; do not rewrite without asking. The About bio and the footer line were drafted by Claude for the owner's approval.
- Share images (`public/static/twitter-card.png` for the homepage, `public/static/1200x630.png` as the fallback) come from `npm run og` too; rerun it if the hero line, role or status changes.
- Favicons (`public/favicon.svg`, `.ico`, PNG sizes, Android and Windows tiles, manifest colours) are the handwritten "r" cut from the owner's wordmark, in espresso ink on a cream rounded tile (`#F9F5EE`). The SVG embeds the PNG, so regenerate all sizes together if the wordmark changes.
- The resume lives on the site at `/resume` (`src/pages/resume.astro`): the A4 PDF rendered to `src/assets/resume/resume.png` (3.2x, crisp), with the email and GitHub links overlaid, plus a drawn download icon for `public/resume.pdf` (saved as `Rohan's_Resume.pdf`). When the resume changes, replace `public/resume.pdf` and re-render the PNG (PyMuPDF, 3.2x) together. Nav and footer link to `/resume`.
- Projects live in `src/content/projects/*.md` or `*.mdx` (one file each; use MDX only when the write-up embeds a component such as a diagram from `src/components/diagrams/`). Frontmatter: `name`, `order`, `description`, `tags`, optional `image` (path to a file in `src/assets/projects/`), `role`, `year`, `status`, `caption` (one sentence under the card), `shape` (the system in a few words), `credit` (photo credit). Cover photos are Unsplash (see `docs/credits.md`). There is no external `link` field on purpose (the owner does not share project links). Cards on Home link to a dedicated page `/projects/[id]` (`src/pages/projects/[id].astro`), which renders the full markdown body with a table of contents and previous/next links. Write body headings as `##` (the page title is the h1).
- No emojis and no em dashes anywhere on the site (owner rule).
- `dist/`, `.astro/`, `node_modules/`, `.env`, and most of `.impeccable/` are git-ignored.

## Design work (Impeccable)

The `impeccable` plugin (v4.3.1, marketplace `pbakaus/impeccable`) is installed. All UI and visual work goes through the `impeccable` skill (`/impeccable ...`).

- Product truth: `PRODUCT.md`. Visual system: `DESIGN.md` (written at the end of the redesign by the documenter). Surface strategy and the direction contract: the surface brief (`impeccable surface-brief read src/pages/index.astro`).
- Build path is code-first (`.impeccable/config.json`).
- Never copy the direction contract into shipped source, comments, or attributes.
- Run `impeccable detect --json <changed files>` once when the UI is finished; do not run it during concept selection.
- Rules for agents live in `.claude/rules/`. The redesign plan and content inventory live in `docs/`.
