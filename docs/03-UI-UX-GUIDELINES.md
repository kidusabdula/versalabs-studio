# VersaLabs Studio - UI/UX Guidelines

## 1. Sheets of Colour, Real Screens, Movement

Version 4 (31 December 2026), modelled at Kidus's request on the Revax Export site: a page is a stack of full-width
sheets of flat colour with large round corners, very wide and heavy headings, and real screens, always level and never
piled up (Kidus, 2026-12-31).

- **Every project owns its colours, from its own site.** The card, the whole project page, its related links and its
  social card use the same two palettes, so a visitor who clicks a green card lands on a green page.
- **The studio's own colours** are midnight ink, cobalt and citron, with lilac, mint and stone in support.
- **Real screens above everything.** Every picture shows the actual product.
- **Flat only.** No gradients, glows, blurs, textures or glass. Depth is one soft shadow under a screen.
- **Movement is the decoration.** It moves and scales; text never fades, so every frame can be read.

## 2. Design Tokens

Every colour is a CSS variable, mapped to Tailwind utilities through `@theme inline` in `src/app/globals.css`.
Components use only the semantic names (`bg-surface`, `text-fg-3`, `border-line`), never a hex value.

| Token | Use |
|---|---|
| `background` | The page, or the sheet you are in |
| `surface` / `surface-2` / `disc` | Cards; a recessed area; the social card's circle |
| `foreground`, `fg-2`, `fg-3`, `fg-4` | Headings, then text steps |
| `line` / `line-2` / `wash` | Rules (2px); a quiet fill |
| `accent` | Eyebrows and roles |
| `btn` / `btn-fg` | The button and the round arrow |
| `ok` / `dev` / `err` | Status dots and form errors only |

### Palettes

`scripts/make-palettes.mjs` holds one short row per palette (ground, text, button, button text) and writes
`src/app/palettes.css`. Never edit that file by hand.

- A `.tint-*` class redefines the tokens for everything inside it, in both themes, so nothing inside needs a special
  class. `tintClass()` in `src/content/showcase.ts` builds the name.
- A project has two: `tint-<slug>` (card, opening, closing) and `tint-<slug>-alt` (the body of its page).
- `.on-ground` puts the page's own ground back inside a sheet (the contact form).
- `scripts/check-contrast.mjs` runs in `pnpm build` and fails if any text pair drops below 4.5:1, or if a visible
  project has no pair of palettes.

### Theme

Dark by default (`data-theme="dark"` on `<html>`; `:root` holds the light values). The header's switch keeps the choice
in `localStorage` (`theme`), and an inline script applies it before the first paint. Only the ground changes: sheets keep
their colours in both themes.

### Type

- **One family:** Mona Sans, one variable file with its width axis, preloaded with `display: optional`.
- **Headings:** `.t1` (a page's name), `.t2` (a section, or a long page name), `.t3` (a tile or a card), `.t4` (a
  subtitle). Extra bold, set wide, tight, balanced, in Title Case.
- **Text** (`styles.ts`): `LEAD`, `BODY`, `LABEL`. Nothing under 13px.
- **Names** with a hyphen go through `<Name>`, so "E-Commerce" is never split across two lines.

### Layout

- `CONTAINER` is a 104rem column with a gutter that grows with the screen (`--gutter`). `SECTION` is the vertical rhythm.
- `--big` rounds sheets and tiles, `--round` rounds cards. Buttons and pills are fully round.
- Every page works from 360px up with no horizontal scroll.

## 3. Components

- **`ButtonLink` / `.btn`** (`ui/Button.tsx`): a pill with a round arrow, whose disc fills the pill on hover. `ghost` is
  the second choice; `external` opens a new tab and says so. `.round` is the same arrow alone.
- **`Hero`, `Deck`** (home): one product screen, whole and at full width, on cobalt; the products as a swiped deck.
- **`ChatButtons`, `FloatingChat`:** WhatsApp and Telegram in their own colours, with the first message already typed.
  The floating pair hides while the page's own buttons are on screen. All numbers and links are in
  `src/lib/contact-links.ts`.
- **`PageHero`:** a sheet with the page's name, and a `ScreenStrip` that slides sideways with the scroll.
- **`ProjectTile` / `ProjectBar`:** a project as a tile, or as a bar in an overlapping stack.
- **`ProductRows`, `ServicesSection`:** full-width sheets that slide over one another.
- **`ClosingPanel` / `CallToAction`:** the last sheet of every page.
- **`CaseStudy`:** a project's page, entirely in its two palettes.
- **Status** (`Badge.tsx`): two only. A filled dot is In Production, a ring is Coming Soon. Client work shows its
  industry and never a status.
- **Navigation:** a solid ink bar; below 1024px a full-screen menu that keeps the focus inside and closes on Escape.
- **Skip link:** "Skip to content" is the first thing a keyboard reaches, and goes to `<main id="main">`.

## 4. Product Imagery

`src/components/ui/ProductShot.tsx` is the one way to show a product image.

- **A desktop screenshot** has round corners and a shadow, at 16:10, cropped from the top left. **A phone screenshot**
  sits in a plain bezel. No drawn browser bar.
- **What leads a project** is set in `src/content/showcase.ts`: a desktop shot with a phone in front of it, or up to
  three phones.
- **Small copies:** tiles use `public/images/cuts/`. Run
  `node scripts/make-cuts.mjs` after changing a lead picture. The build fails if one is missing.
- **The gallery** shows the screens not already on the page, then "Show All".
- **No layout shift:** every frame has a fixed shape before its image loads. The lead shot is fetched first
  (`priority`); others in the first view load at once (`eager`).
- **Image files:** WebP in `public/images/<slug>/`, listed in the project file (the build checks both ways), under about
  400 KB each.
- **An illustration** of a product with no public screens (Versa Ops, VersaLabs ADE) comes from that product's own
  landing page, and its description says it is one.
- **Before a shot ships,** look at it: no real person's name, no client's customer, no framework name, no developer tool
  badge, and no figures that read as a real business's results.

## 5. Motion

All in `globals.css`, driven by the scroll position with no script. Only `Deck` uses JavaScript. No pinned or canvas scenes:
the home page's was removed at Kidus's request (2026-12-31).

- **First view:** `.land` (screens rise a little into place) and `.drop` (the heading).
- **On scroll:** `.rise` / `Reveal`, `.grow` (tiles), `.tilt` (screens rise), `.drift`, `.strip`, `Read` (a sentence
  fills in word by word), `.draw` (the line down the steps).
- **On hover:** `.turn` and `.turn-more` lift a tile's screens.
- **Nothing is rotated**, at rest or on the way in.
- **Clip, never hide:** `animation-timeline: view()` follows the nearest scroll container, and `overflow: hidden` makes
  one. Anything holding these classes uses `overflow-clip`.
- **Reduced motion** turns all of it off.
- **Recordings** (`LoopVideo`): muted, with a poster, playing only in view, with a pause button.
- **The viewer** (`ImageLightbox`) keeps the focus inside, closes on Escape and returns the focus.

## 6. Banned Practices

- Gradients, gradient text, glows, blurs, textures and glass.
- Animation that loops on its own, or that fades text in.
- Mono or all-caps labels.
- Colours outside the tokens, or a colour on a project that isn't its own.
- Stock art, or a made-up interface standing in for a product.
- A second typeface.
