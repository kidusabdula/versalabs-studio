// The site's shared look, as class strings that server and client components both use. Every colour is a semantic
// token from src/app/globals.css, and a panel (`ink`, `tint-*`) redefines those tokens for what is inside it, so one
// set of classes works on the page, on a card and on any coloured panel, in both themes.
// docs/03-UI-UX-GUIDELINES.md describes the system; use these instead of writing new ones.

// One 1320px column. Panels, cards and the header all line up on its edges.
export const CONTAINER = 'mx-auto w-full max-w-[1368px] px-3 sm:px-5 lg:px-6';

// Vertical rhythm between page sections. Space separates them; there are no rules between sections.
export const SECTION = 'pt-20 md:pt-28 lg:pt-36';

// A panel: a large rounded block of one flat colour. Add `ink` or a `tint-*` class. PANEL_PAD is its inner margin.
export const PANEL = 'relative overflow-hidden rounded-[28px] bg-background text-foreground lg:rounded-[40px]';
export const PANEL_PAD = 'px-6 sm:px-10 lg:px-16';

// A list of tiles that a phone swipes sideways, one tile at a time with the next one showing at the edge. From a tablet
// up the list is whatever grid the page gives it. RAIL goes on the list, RAIL_ITEM on each item.
export const RAIL =
  'max-md:-mx-3 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:scroll-px-3 max-md:overflow-x-auto max-md:px-3 max-md:[scrollbar-width:none]';
export const RAIL_ITEM = 'max-md:w-[86%] max-md:shrink-0 max-md:snap-start';

// Type: Outfit throughout, tight and heavy for headings.
export const EYEBROW = 'block text-[15px] font-semibold tracking-[-0.005em] text-accent';
export const DISPLAY =
  'font-display text-[44px] font-semibold leading-[0.98] tracking-[-0.04em] text-foreground text-balance sm:text-[62px] lg:text-[78px]';
export const H1 =
  'font-display text-[40px] font-semibold leading-[1] tracking-[-0.038em] text-foreground text-balance sm:text-[54px] lg:text-[66px]';
export const H2 =
  'font-display text-[34px] font-semibold leading-[1.03] tracking-[-0.035em] text-foreground text-balance sm:text-[44px] lg:text-[56px]';
export const H3 = 'font-display text-[21px] font-semibold leading-[1.2] tracking-[-0.02em] text-foreground';
export const SUBTITLE = 'font-display text-[21px] leading-[1.3] tracking-[-0.015em] text-fg-2 text-balance md:text-[25px]';
export const LEAD = 'max-w-[58ch] text-[17px] leading-[1.55] text-fg-2 text-pretty sm:text-[19px]';
export const BODY = 'text-[16px] leading-[1.6] text-fg-3 text-pretty';
// A small label beside a value or over a list.
export const LABEL = 'text-[14px] font-medium text-fg-3';

// One button system: a 48px pill. Primary is the accent on the page and the strongest contrast inside a panel.
const BUTTON =
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold tracking-[-0.005em] transition-colors duration-150';
export const BUTTON_PRIMARY = `${BUTTON} min-h-12 px-6 py-2.5 text-[16px] bg-btn text-btn-fg hover:bg-btn-hover`;
export const BUTTON_PRIMARY_SMALL = `${BUTTON} h-10 px-5 text-[15px] bg-btn text-btn-fg hover:bg-btn-hover`;
export const BUTTON_SECONDARY = `${BUTTON} min-h-12 px-6 py-2.5 text-[16px] bg-wash text-foreground hover:bg-btn hover:text-btn-fg`;
export const ICON_BUTTON =
  'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-wash text-foreground transition-colors hover:bg-line';
export const TEXT_LINK =
  'group/link inline-flex items-center gap-1.5 text-[17px] font-semibold tracking-[-0.01em] text-accent underline decoration-transparent underline-offset-[6px] transition-colors hover:decoration-current';
// A link inside running text.
export const INLINE_LINK = 'text-foreground underline decoration-line-2 underline-offset-4 hover:decoration-foreground';

// Cards: white on the ground, a 24px radius, a soft shadow and no border.
export const CARD = 'rounded-[24px] bg-surface shadow-card';
export const CARD_LINK = `${CARD} group transition-shadow duration-200 hover:shadow-shot`;

// The round arrow in the corner of a linked tile: it fills with the button colour on hover.
export const ROUND_ARROW =
  'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-wash text-foreground transition-colors duration-200 group-hover:bg-btn group-hover:text-btn-fg';

export const BADGE = 'inline-flex items-center gap-2 whitespace-nowrap text-[14px] font-medium leading-none text-fg-2';
export const CHIP = 'inline-flex items-center rounded-full bg-wash px-3 py-1.5 text-[14px] font-medium leading-none text-fg-2';
// A pill that is also a control or a link (filters, examples).
export const PILL =
  'inline-flex min-h-10 items-center rounded-full px-4 py-1.5 text-[15px] font-medium transition-colors';
export const PILL_IDLE = 'bg-surface text-fg-2 shadow-card hover:text-foreground hover:shadow-shot';
export const PILL_ON = 'bg-btn text-btn-fg';

// Form fields, recessed on a card. INPUT_BASE has no shape or ground, for a field that sits on the page itself.
export const INPUT_BASE =
  'w-full border px-4 py-3 text-[16px] text-foreground placeholder:text-fg-4 transition-colors focus:border-accent aria-[invalid=true]:border-err-line';
export const INPUT = `${INPUT_BASE} rounded-2xl border-line bg-background hover:border-line-2`;
