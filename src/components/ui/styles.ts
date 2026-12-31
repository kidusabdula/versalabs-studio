// The site's shared look, as class strings that server and client components both use. Every colour is a semantic
// token, and a panel (`tint-*`, src/app/palettes.css) redefines those tokens for what is inside it, so one set of
// classes works on the ground, on a card and on any coloured sheet, in both themes. The type scale (.t1 to .t4), the
// sheets and the buttons are in src/app/globals.css. docs/03-UI-UX-GUIDELINES.md describes the system.

// The page's column: a wide gutter, and an edge on very large screens.
export const CONTAINER = 'mx-auto w-full max-w-[104rem] px-[var(--gutter)]';

// Room inside a sheet and between sections.
export const SECTION = 'py-[clamp(4.5rem,9vw,9rem)]';

// A sheet of colour across the page. Add a `tint-*` class.
export const SHEET = 'sheet';

export const EYEBROW = 'block text-[1.0625rem] font-bold tracking-[-0.012em] text-accent';
export const LEAD = 'max-w-[54ch] text-[clamp(1.12rem,1.4vw,1.4rem)] leading-[1.45] text-fg-2 text-pretty';
export const BODY = 'text-[1.0625rem] leading-[1.55] text-fg-3 text-pretty';
// A small label beside a value or over a list.
export const LABEL = 'text-[0.95rem] font-semibold text-fg-3';

// The theme switch and the menu button.
export const ICON_BUTTON =
  'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-wash';
export const TEXT_LINK =
  'group/link inline-flex items-center gap-2 text-[1.0625rem] font-bold tracking-[-0.012em] text-foreground underline decoration-2 decoration-line-2 underline-offset-[7px] transition-colors hover:decoration-current';
// A link inside running text.
export const INLINE_LINK = 'text-foreground underline decoration-line-2 underline-offset-4 hover:decoration-foreground';

export const CARD = 'rounded-[var(--round)] bg-surface text-foreground';
export const BADGE = 'inline-flex items-center gap-2.5 text-[1rem] font-bold leading-tight tracking-[-0.01em] text-fg-2';
export const CHIP = 'inline-flex items-center rounded-full bg-wash px-4 py-2 text-[0.95rem] font-semibold leading-none text-foreground';
// A pill that is also a control or a link (filters, tabs, examples).
export const PILL =
  'inline-flex min-h-12 items-center gap-2.5 whitespace-nowrap rounded-full px-5 text-[1rem] font-bold tracking-[-0.012em] transition-[background-color,color,box-shadow,transform] duration-200 active:scale-95';
export const PILL_IDLE = 'text-foreground shadow-[inset_0_0_0_2px_var(--line-2)] hover:shadow-[inset_0_0_0_2px_var(--fg)]';
export const PILL_ON = 'bg-btn text-btn-fg';

// Form fields. INPUT_BASE has no shape or ground, for a field that sits on the page itself.
export const INPUT_BASE =
  'w-full border-2 px-5 py-3.5 text-[1.0625rem] text-foreground placeholder:text-fg-4 transition-colors focus:border-foreground aria-[invalid=true]:border-err-line';
export const INPUT = `${INPUT_BASE} rounded-[1.1rem] border-line bg-background hover:border-line-2`;
