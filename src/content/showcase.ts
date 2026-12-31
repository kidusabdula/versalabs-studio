// The real pictures that stand for each project wherever it is shown. Its colours need no entry here: they are the
// `tint-<slug>` and `tint-<slug>-alt` classes in src/app/palettes.css (scripts/make-palettes.mjs), taken from the
// project's own site or app, so a card, the project's page and its social card always match.
//
// - `shot` is a desktop picture, `phones` are phone pictures. A tile shows the shot with the first phone in front of it,
//   or the first phone alone; the project's page leads with the shot, or with up to three phones.
//
// Every picture must be in that project's gallery; the build checks it (src/content/projects/index.ts). Cards use small
// copies of these pictures: after a change here, run `node scripts/make-cuts.mjs`.

// A panel colour: a project's slug, or one of the studio's own (ink, cobalt, citron, mint, lilac, stone).
export type Tint = string;

export interface Showcase {
  shot?: string;
  phones?: string[];
}

// The class that makes an element a panel of that colour. `alt` is the same project's second ground.
export const tintClass = (tint: Tint, alt = false) => `tint-${tint}${alt ? '-alt' : ''}`;

const of = (slug: string, shot?: string, phones: string[] = []) => {
  const src = (name: string) => `/images/${slug}/${name}.webp`;
  return [slug, { shot: shot && src(shot), phones: phones.map(src) }] as const;
};

export const SHOWCASE: Readonly<Record<string, Showcase>> = Object.fromEntries([
  // Products
  of('versa-ops', undefined, ['mockup-order-phone']),
  of('versa-fx', 'screen-dashboard-light-desktop'),
  of('versa-rent', 'screen-arrears-desktop', ['screen-arrears-mobile']),
  of('safeframe', 'screen-home-desktop', ['screen-home-mobile']),
  of('versa-estate', 'screen-stacking-plan-desktop', ['screen-units-mobile']),
  of('versalabs-ade', 'mockup-window'),
  // Client work
  of('revax-addis', 'screen-home-desktop', ['screen-home-mobile']),
  of('revax-store', 'screen-products-desktop', ['screen-products-mobile']),
  of('revax-export', 'screen-home-desktop', ['screen-coffee-mobile']),
  of('apex-exam-center', 'screen-home-desktop', ['screen-home-mobile']),
  of('printonline-et', 'screen-04', ['screen-10']),
  of('senior-academy', undefined, ['mockup-home', 'mockup-games', 'mockup-podium']),
  of('pavilion-360', 'screen-home-desktop', ['screen-home-mobile']),
  of('oskaz-ecommerce', 'screen-cart-items-desktop', ['screen-cart-items-mobile']),
  of('live-addis', 'screen-home-desktop', ['screen-home-mobile']),
  of('pana-sport', 'screen-01', ['screen-23']),
  of('tamem-kitfo', 'screen-menu-desktop', ['screen-home-mobile']),
  of('unlock-ethiopia-potential', 'screen-04', ['screen-10']),
  of('minab-clothing', 'screen-home-desktop', ['screen-home-mobile']),
]);
