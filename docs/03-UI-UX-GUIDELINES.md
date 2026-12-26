# VersaLabs Studio - UI/UX Guidelines

## 1. Flat Colour, Real Screens

A dark page with raised cards, and a cool, light theme on the switch. Everything loud happens inside panels: large rounded blocks of one flat colour,
with the real product standing on them. The look comes from the studio's own recent work: Apex Exam Center and Revax
(two-tone headlines, the floating navigation pill) and Senior Academy (flat circles, icon tiles, colour blocks).

- **Real screens above everything.** The first view of the home page and of every project shows the product itself.
- **Every project owns a colour** (`src/content/showcase.ts`). Its tile, its page, its related links and its social
  card all use it, so a visitor knows where they are.
- **The chrome stays neutral.** Page, cards and text are cool neutrals, with cobalt as the one accent.
- **Flat only.** No gradients, glows, blurs, textures or glass. Depth is a soft shadow under a card or a screen.
- **Products first.** Home, the footer and the navigation put the products ahead of client work and services.

The shared class strings live in `src/components/ui/styles.ts`. Use them instead of writing new ones.

## 2. Design Tokens

Every colour is a CSS variable in `src/app/globals.css`, mapped to Tailwind utilities through `@theme inline`.
Components use only the semantic names (`bg-surface`, `text-fg-3`, `border-line`), never a hex value or a zinc class.

| Token | Light | Dark (default) | Use |
|---|---|---|---|
| `background` | `#F3F5F9` | `#0D0D0F` | The page, or the panel you are in |
| `surface` / `surface-2` | `#FFFFFF` / `#E7EBF3` | `#17181C` / `#212329` | Cards; a recessed area |
| `foreground` | `#0D0D0F` | `#FFFFFF` | Headings |
| `fg-2` / `fg-3` / `fg-4` | `#30333C` / `#525763` / `#5D6270` | `#D6D8DE` / `#A9ACB6` / `#9599A4` | Text steps |
| `line` / `line-2` / `wash` | ink 10% / 20% / 5% | white 10% / 20% / 6% | Hairlines; a quiet fill |
| `accent` | `#1F4DFF` | `#9DB0FF` | Links, eyebrows |
| `btn` / `btn-hover` / `btn-fg` | cobalt / deep cobalt / white | the same | The primary button |
| `ok` / `dev` / `err` | green / violet / red | light steps | Status dots and form errors only |
| `--logo-1/2/3` | the brand kit's on-light greys | on-dark greys | The logo mark's facets. Never recoloured |

### Panels Are Scopes

`.ink` and the eleven `.tint-*` classes redefine those same variables for everything inside them. `text-foreground`, a
border or a `BUTTON_PRIMARY` inside a panel takes that panel's colours with no extra class, in both themes.

- Dark grounds, white text: `ink`, `tint-cobalt`, `tint-navy`, `tint-green`, `tint-rose`, `tint-violet`.
- Bright grounds, ink text: `tint-lime`, `tint-amber`, `tint-orange`, `tint-lemon`, `tint-sky`, `tint-stone`.

`scripts/check-contrast.mjs` runs in `pnpm build`. It reads `globals.css` and fails if a text pair on the page, a card
or a panel drops below 4.5:1, or if the social card colours in `src/lib/og.tsx` stop matching.

### Theme

Dark by default (`data-theme="dark"` on `<html>`; `:root` holds the light values). The switch in the header (`ThemeToggle`, a pressed/unpressed button) sets `data-theme` on `<html>` and
keeps the choice in `localStorage` (`theme`). An inline script in `<head>` (`src/app/layout.tsx`) applies it before the
first paint, so there is no flash. The `dark:` variant is only for what differs beyond the tokens (the switch's icon).

### Type

- **One family:** Outfit, the brand face, as one preloaded variable file with `display: optional`. Don't add a second
  family: every font file is on the mobile critical path.
- **Scale** (`styles.ts`, phone / tablet / desktop): `DISPLAY` 44/62/78px and `H1` 40/54/66px for a page's heading, `H2`
  34/44/56px for a section, `H3` 21px, `SUBTITLE` 21-25px, `LEAD` 17-19px at most 58 characters wide, `BODY` 16px,
  `LABEL` 14px. Headings are semibold, tightly tracked, balanced, in Title Case. Nothing on the site is under 14px.
- **Two-tone headlines** (`PageHero`, `Hero`): the second half takes `accent`. One headline on a page.
- **Names** with a hyphen go through `<Name>`, so "E-Commerce" is never split across two lines.

### Layout

- A 1320px column (`CONTAINER`) with a 12px gutter on a phone, 20px on a tablet and 24px on a desktop. Panels, cards and
  the header line up on its edges.
- Section rhythm (`SECTION`): 80 / 112 / 144px of space, and no rules between sections.
- Radii: panels 28px (40px on a desktop), tiles and cards 24px (32px when large), buttons and pills round.
- Every page works from 360 to 1440px with no horizontal scroll.

## 3. Components

- **`ProjectTile`:** the one card for a product or a client story: the project's colour, its name, its screens running
  off the bottom edge. A project with no pictures shows its summary set large instead.
- **`ScreenWall`:** four real screens on coloured tiles, at the right of a first panel. The home page and `PageHero`
  (`tiles`) both use it. Which projects each page shows is set in `src/content/home.ts`.
- **`PageHero`:** the ink panel that opens a listing page.
- **`ClosingPanel`:** the coloured panel with the page's one call to action, at the foot of every page.
  On a desktop a project's screens run off its right side (`screens`, or `show` on `CallToAction`); a phone leaves them out.
- **`RAIL` / `RAIL_ITEM`:** a list of tiles that a phone swipes sideways, with the next tile showing at the edge. Used for
  the home page's products and featured work. Listing pages keep the full column, so nothing is hidden there.
- **Buttons:** 48px pills. `BUTTON_PRIMARY` is cobalt on the page and the strongest contrast inside a panel;
  `BUTTON_SECONDARY` is a quiet fill. `TEXT_LINK` has an arrow; `INLINE_LINK` is for running text.
- **Cards** (`CARD`): white, 24px radius, a soft shadow, no border.
- **Status** (`Badge.tsx`): two only. A filled dot is In Production, a ring is Coming Soon. Client work shows its
  industry and never a status.
- **`Disc`:** the flat circle in a panel's corner, one shade from its ground. The only decoration on the site, one per
  panel.
- **Navigation bar:** a white pill that floats over the page. Below 1024px the links fold into a card that closes on
  Escape, on a link and on navigation.
- **Skip link:** "Skip to content" is the first thing a keyboard reaches, and goes to `<main id="main">`.

## 4. Product Imagery

`src/components/ui/ProductShot.tsx` is the one way to show a product image.

- **A desktop screenshot** has rounded corners and a shadow, at a fixed 16:10, cropped from the top left. No drawn
  browser bar.
- **A phone screenshot** sits in a plain bezel at 9:19.5.
- **What leads a page** is set per project in `src/content/showcase.ts`: a colour, and a desktop shot with a phone in
  front of it, or up to three phones. The build fails if it names a picture the project doesn't list.
- **Wide mockups** (a screen tilted on a coloured backdrop) aren't shown: the plain screens show the same pages, larger
  and readable. The files stay in the repo and in each project's `gallery`.
- **The gallery** shows the screens not already on the page: four desktop and four phone (eight for a phone-only
  project), then "Show All".
- **No layout shift:** every frame has a fixed shape before its image loads. Give each image a correct `sizes`. The lead
  shot of a page is fetched first (`priority`); others in the first view load at once without a preload (`eager`).
- **Image files:** WebP in `public/images/<slug>/`, listed in the project file (the build checks both ways). They are
  served as they are, so keep each under about 400 KB.
- **An illustration** of a product with no public screens (Versa Ops, VersaLabs ADE) comes from that product's own
  landing page, and its description says it is one.
- **Before a shot ships,** look at it: no real person's name, no client's customer, no framework name, no developer tool
  badge, and no figures that read as a real business's results.

## 5. Motion

- **One entrance:** `Reveal` (`src/components/ui/motion.tsx`, a server component) settles a section 28px upward as it
  scrolls into view. It is a CSS scroll-driven animation: no script, and it moves without fading. Never put it on a
  page's first view.
- **One hover:** a tile's screens lift 8px and its arrow fills.
- **The viewer** (`ImageLightbox`) renders in a portal on `<body>` and stays dark in both themes. Focus starts on Close,
  Tab stays inside, Escape closes it, and focus returns to the picture that opened it.
- **Recordings** (`LoopVideo`): muted, with a poster, loaded and playing only in view, with a pause button.
- **Reduced motion** turns all of it off; a recording shows its poster.

## 6. Banned Practices

- Gradients, gradient text, glows, blurs, textures and glass.
- Infinite or looping decorative animation, parallax, marquees.
- Mono or all-caps labels, and text under 14px.
- Colours outside the tokens, or a colour on a project that isn't its own.
- Tilted mockups, stock art, or a made-up interface standing in for a product.
- A second typeface.
