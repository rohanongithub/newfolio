# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and hiring managers, plus anyone with a project to hand him. Rohan is currently employed as SWE at TechCrafter and is open to projects (owner's update, 2026-09-21); the site's hiring-pipeline wording ("Advance to interview") was deliberately kept by the owner. They skim fast, judge in seconds, and want to reach the resume or make contact.

Secondary (unconfirmed, do not design for first): engineers and peers who read the projects in depth.

## Product Purpose

A personal portfolio for Rohan, SWE at TechCrafter (BTech CSE, JSSATE, Bengaluru), that shows his work and gets project enquiries sent to him. Success: a recruiter understands who he is, sees proof of what he has built, and opens the resume or emails him.

## Positioning

The site is a working developer's own site, not a template. It carries real projects, art, and work history from the resume. Which of these signals survive is a design decision, not a product commitment.

## Operating Context

- Static site deployed to Vercel, served at `rohandev.online` (project still named `rohandev` on Vercel).
- Content lives in Astro content collections: `authors`, `projects`, `art`.
- The resume lives on Google Drive only (`PROFILE.resume` in `src/consts.ts`); the repo holds no resume PDFs.

## Capabilities and Constraints

- Stack: Astro 5 (static output), React 18 islands, Tailwind 3, shadcn/ui (Radix). Stays as is.
- Routes that exist and must keep working: `/`, `/about` (the About page with experience, since the `inspo` redesign), `/easel`, `/projects/[id]`, `/404`, `/robots.txt`.
- Build is `astro check && astro build`; it must pass.
- Decided by the owner: the production domain is `https://rohandev.online` (a GoDaddy domain, DNS pointed at Vercel; the `rohandev.vercel.app` Vercel subdomain still works and redirects), and the Google Drive link is the canonical resume. Project covers are Unsplash stand-ins (the owner asked for free internet images); captions and one-line system notes were added at the owner's request to hint at an interest in system design.

## Brand Commitments

- Name: Rohan; site title `rohandev`.
- Handles: GitHub `rohanongithub`, LinkedIn `rohxnp` (https://www.linkedin.com/in/rohxnp/).
- Status line to preserve: "Open to projects". Current role: SWE at TechCrafter.
- The old look (black bento, pixel fonts, dark-only) was replaced at the owner's request and is not binding.

## Evidence on Hand

- No blog: it was removed entirely (routes, tags, authors, RSS) at the owner's request. Rohan's Procreate drawings live on the Easel (`/easel`), a dark walkthrough gallery. The ten current pieces are the owner's real drawings.
- Four projects (AEGIS, AuthScale, XchangeCenter, StoxArena). Earlier note: AEGIS (`src/content/projects/aegis.md`, industrial safety platform, team, 2026, in progress) and AuthScale (`src/content/projects/authscale.mdx`, AWS authentication platform, solo, 2026, completed). Neither cover image has been supplied yet, so both show a two-letter placeholder tile. Project rows on Home and Works are tiles that open a dedicated page at `/projects/[id]` with the full write-up; there are no external project links (the owner does not share them).
- Branded share images (`public/static/twitter-card.png`, `1200x630.png`) and an avatar (`public/avatar.svg`).
- Employers from the resume: TechCrafter (SWE, intern) and SuprMentr Technologies (intern). Absent, so must not be fabricated: testimonials, other employer names, metrics, awards, analytics, and any project claims not in the content files.

## Product Principles

1. The resume and contact action are one glance away on every page.
2. Proof beats adjectives: show real projects, writing, and activity rather than describing skill.
3. Nothing is invented. Copy, links, and claims come from what Rohan has published or confirms.
4. Fast to scan on a phone; a recruiter may open the link from a message.
5. Existing routes, content collections, and RSS keep working through the redesign.

## Accessibility & Inclusion

No product-specific requirement was established. Baseline: WCAG AA contrast, keyboard-reachable navigation, visible focus, and respect for `prefers-reduced-motion`.
