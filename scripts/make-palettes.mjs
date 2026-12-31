// Writes src/app/palettes.css: the colours of every panel on the site. Edit SEEDS below, then run
//   node scripts/make-palettes.mjs
// and commit both files. Every project has two grounds taken from its own site or app: `tint-<slug>` is its card, its
// page's opening and closing, and its social card; `tint-<slug>-alt` is the rest of its page. scripts/check-contrast.mjs
// then proves that every text and button colour on them passes AA.

import { writeFileSync } from 'node:fs';

const INK = '#0b0d14';
const WHITE = '#ffffff';

// name: [ground, text, button, button text, accent (optional: the button's colour where it is readable)]
const SEEDS = {
  // The studio's own
  ink: ['#0a0f2b', WHITE, '#dcff50', INK],
  cobalt: ['#1f4dff', WHITE, '#dcff50', INK],
  citron: ['#dcff50', INK, INK, WHITE],
  mint: ['#9ce8c9', INK, INK, WHITE],
  lilac: ['#cbbcff', INK, INK, WHITE],
  stone: ['#d5dcea', INK, INK, WHITE],
  // Products
  'versa-ops': ['#e6e6ea', INK, '#0b0b0d', WHITE],
  'versa-ops-alt': ['#0f0f12', WHITE, WHITE, '#0b0b0d'],
  'versa-fx': ['#1d1e24', WHITE, WHITE, '#0b0b0d'],
  'versa-fx-alt': ['#f1f1f4', INK, '#0b0b0d', WHITE],
  'versa-rent': ['#f98185', INK, '#26080b', WHITE],
  'versa-rent-alt': ['#26080b', WHITE, '#f98185', INK],
  safeframe: ['#1f5ad0', WHITE, WHITE, '#0a1b40'],
  'safeframe-alt': ['#e8f0fe', '#0a1b40', '#1f5ad0', WHITE],
  'versa-estate': ['#00734b', WHITE, WHITE, '#032a1d'],
  'versa-estate-alt': ['#e3f4ec', '#032a1d', '#00734b', WHITE],
  'versalabs-ade': ['#f6c02c', INK, '#0c0c0e', WHITE],
  'versalabs-ade-alt': ['#0c0c0e', WHITE, '#f6c02c', INK],
  // Client work
  'revax-addis': ['#8fcdfb', '#081c40', '#081c40', WHITE],
  'revax-addis-alt': ['#081c40', WHITE, '#8fcdfb', '#081c40'],
  'revax-store': ['#0669a0', WHITE, WHITE, '#081c40'],
  'revax-store-alt': ['#e4f1fb', '#081c40', '#0669a0', WHITE],
  'revax-export': ['#0b6646', WHITE, '#ffc53d', '#0b1f17'],
  'revax-export-alt': ['#0b1f17', WHITE, '#ffc53d', '#0b1f17'],
  'apex-exam-center': ['#0c1d40', WHITE, '#64cbfe', '#0c1d40'],
  'apex-exam-center-alt': ['#eaf5fd', '#0c1d40', '#0c1d40', WHITE],
  'printonline-et': ['#feb901', INK, INK, WHITE],
  'printonline-et-alt': ['#191610', WHITE, '#feb901', INK],
  'senior-academy': ['#1d58de', WHITE, WHITE, '#0a1f57'],
  'senior-academy-alt': ['#eaf0ff', '#0a1f57', '#1d58de', WHITE],
  'pavilion-360': ['#74c13a', '#0a0f06', '#0a0f06', WHITE],
  'pavilion-360-alt': ['#0b0e09', WHITE, '#74c13a', '#0a0f06'],
  'oskaz-ecommerce': ['#f8cd76', '#2a1b00', '#2a1b00', WHITE],
  'oskaz-ecommerce-alt': ['#2a1b00', WHITE, '#f3b130', '#2a1b00'],
  'live-addis': ['#1d2d5a', WHITE, '#fef5a6', '#141f40'],
  'live-addis-alt': ['#fdf7bd', '#141f40', '#1d2d5a', WHITE],
  'pana-sport': ['#cf1314', WHITE, WHITE, '#0b0b0d'],
  'pana-sport-alt': ['#0c0c0e', WHITE, '#cf1314', WHITE, '#ff8583'],
  'tamem-kitfo': ['#ec7a30', '#1c0e06', '#1c0e06', WHITE],
  'tamem-kitfo-alt': ['#25140a', WHITE, '#ec7a30', '#1c0e06'],
  'unlock-ethiopia-potential': ['#cdb49c', '#23180f', '#23180f', WHITE],
  'unlock-ethiopia-potential-alt': ['#23180f', WHITE, '#cdb49c', '#23180f'],
  'minab-clothing': ['#b42c15', WHITE, WHITE, '#2a0a04'],
  'minab-clothing-alt': ['#f3eeee', '#2a0a04', '#b42c15', WHITE],
};

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const hex = (c) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
const mix = (a, b, t) => hex(rgb(a).map((v, i) => v + (rgb(b)[i] - v) * t));
const lum = (h) => {
  const [r, g, b] = rgb(h).map((c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

function vars([bg, fg, btn, btnFg, accent]) {
  const light = lum(fg) > lum(bg);
  // A card and a recess on the ground: toward white on a light ground, a step lighter on a dark one. A mid-tone ground
  // with white text steps darker instead, so its text stays readable.
  const mid = light && lum(bg) > 0.03;
  const surface = light ? (mid ? mix(bg, '#000000', 0.16) : mix(bg, WHITE, 0.07)) : mix(bg, WHITE, 0.5);
  const surface2 = light ? (mid ? mix(bg, '#000000', 0.24) : mix(bg, WHITE, 0.12)) : mix(bg, WHITE, 0.25);
  const disc = light ? (mid ? mix(bg, '#000000', 0.12) : mix(bg, WHITE, 0.05)) : mix(bg, fg, 0.07);
  const grounds = [bg, surface, surface2, disc];
  // Secondary text: as far toward the ground as it can go and still pass on all four.
  const soft = (most) => {
    for (let t = most; t > 0; t -= 0.01) {
      const c = mix(fg, bg, t);
      if (grounds.every((g) => ratio(c, g) >= 4.7)) return c;
    }
    return fg;
  };
  const link = accent ?? (grounds.every((g) => ratio(btn, g) >= 4.5) ? btn : fg);
  const alpha = (a) => `rgba(${rgb(fg).join(', ')}, ${a})`;
  return {
    bg, surface, 'surface-2': surface2, muted: surface2, disc,
    fg, 'fg-2': soft(0.16), 'fg-3': soft(0.27), 'fg-4': soft(0.34),
    line: alpha(0.18), 'line-2': alpha(0.36), wash: alpha(0.1),
    btn, 'btn-fg': btnFg, accent: link, ok: link, dev: fg,
    'logo-1': mix(fg, bg, 0.35), 'logo-2': fg, 'logo-3': mix(fg, bg, 0.6),
  };
}

const out = Object.entries(SEEDS).map(
  ([name, seed]) => `.tint-${name} { ${Object.entries(vars(seed)).map(([k, v]) => `--${k}: ${v};`).join(' ')} }`,
);
writeFileSync(
  new URL('../src/app/palettes.css', import.meta.url),
  `/* Written by scripts/make-palettes.mjs. Change the colours there, not here. */\n${out.join('\n')}\n`,
);
console.log(`Wrote ${out.length} palettes.`);
