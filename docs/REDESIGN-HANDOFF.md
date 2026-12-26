# Redesign Handoff (feat/redesign-v3)

The working record for the December 2026 redesign. It stands on its own after a compaction: read it first, then
`git log origin/main..feat/redesign-v3`. The October redesign's record is this file at `c0d6d3d`.

## The Ask

Kidus, 25 Dec 2026: the site "looks hideous"; give it "a proper overhaul of design and beauty" using his recent
projects, Apex, the Revax sites and Senior Academy.

Read two ways, and both are done: those three set the visual language, and they are now client stories on the site.
He approved listing them on 26 Dec 2026.

## Where It Stands

| Item | State |
|---|---|
| Branch | `feat/redesign-v3` from `origin/main` `c0d6d3d`, worktree `C:/Users/kidus/w/studio-v3` |
| Production | **live since 26 Dec 2026** at `933b1f9`, approved by Kidus. The version before it is `c0d6d3d` |
| Look | `docs/03-UI-UX-GUIDELINES.md`, rewritten for this version |
| Preview | built by Vercel from `2faecf2`, behind the Vercel login: `versalabs-studio-git-feat-redesign-v3-versalabs-projects.vercel.app` |
| Review page | `C:/Users/kidus/w/studio-v3-shots/review/index.html`, local: the session had no way to publish it |
| Next | nothing open; the review page's pictures show the light theme |

## What Changed

- **Look:** dark and monochrome became light, with flat colour panels and real screens. Outfit only; Geist Mono is
  gone. The logo mark is untouched. Dark is the default (Kidus, 26 Dec); light is on the switch in the header.
- **Every project has a colour and lead pictures** in `src/content/showcase.ts`. Versa Ops, Versa Rent and VersaLabs ADE
  used to show an empty diagram; now Versa Rent shows its demo workspace, and the other two show the labelled
  illustration from their own landing pages.
- **New client stories:** Apex Exam Center, Revax Addis, Senior Academy.
- **Off the pages:** the tilted mockups on gradient backdrops (64 files, still in the repo). Every project that had
  them has at least 10 plain screens.
- **Viewer:** Tab no longer escapes to the page behind it, and closing it returns focus to the picture. Both faults were
  there before.
- **Build:** `scripts/check-contrast.mjs` checks every text pair in both themes and all panels.
- **Unchanged:** every public URL and redirect, the contact form's behaviour, page titles and descriptions, and the copy
  of the existing projects.

## Rules Held

- Two statuses only, and none on client work. No prices, invented metrics or testimonials.
- Apex, Revax, Senior Academy: no fees or terms, no client customers, no company photos of Revax's own work, no
  handles. Senior Academy's pictures are its published store pictures.
- OSKAZ keeps no live link, PrintOnline's client stays unnamed, SafeFrame keeps its CC BY credit.

## Decisions

Kidus, 26 Dec 2026: yes to 1 and 2; **dark** is the default (3); "beta" and "MVP" come off (5, 6); Next.js goes to
16.4.5. Item 4 got no answer, so it stays as built. The questions as asked:

1. The new look goes to production.
2. Apex, Revax and Senior Academy are listed as client work. To drop one: `visibility: 'hide'` in its project file,
   and take its slug out of `src/content/home.ts` and `src/content/services.ts` (the build fails until both are done).
3. Light is the default theme, dark is a switch.
4. The tilted mockups stay off the pages.
5. The Tamem Kitfo story still says "The site is in beta ahead of handover to the owners". It was there before; the
   two-status rule bans "beta". Has it been handed over?
6. The Eventology story says "It is an MVP", also from before and also against the rule. Which wording is true today?

## Checks

Results on 26 Dec 2026, on the dev server unless it says otherwise. The scripts are outside the repo, in
`C:/Users/kidus/w/studio-v3-shots/`.

| Check | Result |
|---|---|
| Vercel build | passes |
| `pnpm typecheck`, `pnpm lint` | 0 errors |
| `audit.mjs`: 27 routes at 360, 390, 768, 1024 and 1440px | 135 checks, 0 problems |
| `inter.mjs`: menu, filters, viewer, form, theme, reduced motion, social images | 30 of 30 |
| `axe2.mjs`: 26 pages, two widths, two themes | 104 runs, 0 violations; a planted fault is caught |
| `check-contrast.mjs` | 382 pairs, lowest 4.79:1 |
| Live site, 26 Dec: `audit.mjs` and axe (`axe5.mjs`) | 135 checks, 0 problems; 104 runs, 0 violations, both planted faults caught |
| Live speed (Lighthouse mobile, median of 3) | 100 in all four categories on `/`, `/products`, `/work`, `/products/versa-rent`, `/work/apex-exam-center`; LCP 0.9 to 1.2 s, CLS 0 |

Production's speed to hold (mobile, median of 3): 100 on `/`, `/products`, `/work` and `/products/versa-rent`, LCP 0.9 to
1.1 s, CLS 0. The new home page loads about 200 KB of pictures on a phone before scrolling, where production loads none,
so measure it before or straight after the merge (`lh.sh`).

No test sends an email: the form is tested with a field the server rejects, and with the hidden bot field.

Separate from this branch: `pnpm audit` lists 7 moderate Next.js advisories for 16.4.2, all fixed in 16.4.5.

## Round Two (feat/redesign-v3-2)

Kidus approved going live on 26 Dec 2026. He kept the swipe rows. Six fixes found by looking at the live site in the dark theme:

1. Client Work, Services and About open with a wall of real screens (`ScreenWall`) instead of an empty right side.
2. The closing panel shows a project's screens on a desktop.
3. The home page's list of further work has small real pictures instead of dots (`public/images/thumbs/`, 288 by 192).
4. Tamem Kitfo has its real screens, taken from its website on 26 Dec 2026. Its gallery shows events,
   catering and four phones.
   Eventology is off the site until it is finished (Kidus, 26 Dec 2026): `visibility: 'hide'`, and its old URLs go
   to /work through `PARKED` in next.config.ts.
5. VersaLabs ADE is lime. Its old ink panel disappeared into the dark page.
6. On a phone the home page's products and featured work are swiped sideways. The page went from 11,821 to about 8,100px.

Reduced motion: `globals.css` now uses `transition: none`. The old `transition-duration: 0.01ms` gave every element a
transition, and a headline's second half could be painted at the wrong size.

Checks (26 Dec 2026): 135 layout checks, 104 axe runs and 30 interaction checks clean on a local server; Lighthouse
mobile 100 on six preview pages (median of 3; the preview's SEO reads low because of `noindex`). Known cost: the
home page on a phone downloads 1,584 KB in Lighthouse against 937 KB before, because a swipe row loads all its
pictures at once.
