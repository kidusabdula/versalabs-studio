// How each project looks wherever it is shown: its panel colour, and the real pictures that stand on the panel.
//
// - `tint` is one of the panel colours in src/app/globals.css (`.tint-*`, or `ink`).
// - `shot` is a desktop picture, `phones` are phone pictures. A tile shows the shot with the first phone in front of it,
//   or the first phone alone; the project's page leads with the shot, or with up to three phones.
// - A project with neither shows its name large on its colour, never a made-up interface.
//
// Every picture must be in that project's gallery; the build checks it (src/content/projects/index.ts). When two
// projects sit side by side in a list, give them different colours.

export type Tint =
  | 'ink' | 'cobalt' | 'navy' | 'green' | 'rose' | 'violet'
  | 'lime' | 'amber' | 'orange' | 'lemon' | 'sky' | 'stone';

export interface Showcase {
  tint: Tint;
  shot?: string;
  phones?: string[];
}

// The class that makes an element a panel of that colour.
export const tintClass = (tint: Tint) => (tint === 'ink' ? 'ink' : `tint-${tint}`);

const at = (slug: string, tint: Tint, shot?: string, phones: string[] = []): Showcase => {
  const src = (name: string) => `/images/${slug}/${name}.webp`;
  return { tint, shot: shot && src(shot), phones: phones.map(src) };
};

const of = (slug: string, tint: Tint, shot?: string, phones?: string[]) => [slug, at(slug, tint, shot, phones)] as const;

export const SHOWCASE: Readonly<Record<string, Showcase>> = Object.fromEntries([
  // Products
  of('versa-ops', 'cobalt', undefined, ['mockup-order-phone']),
  of('versa-fx', 'green', 'screen-dashboard-light-desktop'),
  of('versa-rent', 'amber', 'screen-arrears-desktop', ['screen-arrears-mobile']),
  of('safeframe', 'rose', 'screen-home-desktop', ['screen-home-mobile']),
  of('versa-estate', 'violet', 'screen-stacking-plan-desktop', ['screen-units-mobile']),
  of('versalabs-ade', 'lime', 'mockup-window'),
  // Client work
  of('revax-addis', 'sky', 'screen-home-desktop', ['screen-shop-mobile']),
  of('revax-export', 'lemon', 'screen-home-desktop', ['screen-coffee-mobile']),
  of('apex-exam-center', 'navy', 'screen-home-desktop', ['screen-home-mobile']),
  of('printonline-et', 'orange', 'screen-04', ['screen-10']),
  of('senior-academy', 'cobalt', undefined, ['mockup-home', 'mockup-games', 'mockup-podium']),
  of('pavilion-360', 'lime', 'screen-home-desktop', ['screen-home-mobile']),
  of('oskaz-ecommerce', 'amber', 'screen-cart-items-desktop', ['screen-cart-items-mobile']),
  of('live-addis', 'lemon', 'screen-home-desktop', ['screen-home-mobile']),
  of('pana-sport', 'green', 'screen-01', ['screen-23']),
  of('eventology', 'violet'),
  of('tamem-kitfo', 'orange', 'screen-menu-desktop', ['screen-home-mobile']),
  of('unlock-ethiopia-potential', 'stone', 'screen-04', ['screen-10']),
  of('minab-clothing', 'rose', 'screen-home-desktop', ['screen-home-mobile']),
]);
