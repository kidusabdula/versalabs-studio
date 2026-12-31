// Fails when a text colour drops below WCAG AA (4.5:1) on a ground it is used on, in either theme and on every panel.
// It reads the tokens from src/app/globals.css and the panels from src/app/palettes.css the way the browser would: the
// theme first, then the panel's own values on top. It also fails when a project has no palette of its own.
//
// Run: node scripts/check-contrast.mjs (also the second step of `pnpm build`).

import { readFileSync, readdirSync } from 'node:fs';

const read = (file) => readFileSync(new URL(`../src/app/${file}`, import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const globals = read('globals.css');
// The theme tokens, then the panels, in the order the browser applies them.
const css = globals.slice(0, globals.indexOf('@theme inline')) + read('palettes.css');
const MIN = 4.5;

// Every rule up to the theme mapping, in order: its selectors and the variables it sets.
const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector, body]) => ({
  selectors: selector.split(',').map((part) => part.replace(/^[\s\S]*;/, '').trim().replace(/\s+/g, ' ')),
  vars: Object.fromEntries([...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()])),
}));
const collect = (...wanted) =>
  Object.assign({}, ...rules.filter((rule) => rule.selectors.some((selector) => wanted.includes(selector))).map((rule) => rule.vars));

const DARK = ':root[data-theme="dark"]';
const light = collect(':root');
const themes = { light, dark: { ...light, ...collect(DARK) } };
const panels = [...new Set(rules.flatMap((rule) => rule.selectors).filter((s) => /^\.tint-[a-z0-9-]+$/.test(s)))];

const parse = (value) => {
  const hex = /^#([0-9a-f]{6})$/i.exec(value);
  if (hex) return [0, 2, 4].map((i) => parseInt(hex[1].slice(i, i + 2), 16)).concat(1);
  const rgba = /^rgba\((\d+), (\d+), (\d+), ([\d.]+)\)$/.exec(value);
  if (rgba) return rgba.slice(1).map(Number);
  throw new Error(`check-contrast can't read the colour "${value}"`);
};
const over = (top, bottom) => top.slice(0, 3).map((c, i) => c * top[3] + bottom[i] * (1 - top[3])).concat(1);
const luminance = ([r, g, b]) => {
  const [R, G, B] = [r, g, b].map((c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const failures = [];
let checked = 0;
let lowest = { value: Infinity };
function check(where, vars, text, ground, wash = false) {
  if (!vars[text] || !vars[ground]) throw new Error(`${where}: --${text} or --${ground} is missing from globals.css`);
  const base = parse(vars[ground]);
  const value = ratio(parse(vars[text]), wash ? over(parse(vars.wash), base) : base);
  const name = `${where}: --${text} on --${ground}${wash ? ' + --wash' : ''}`;
  checked += 1;
  if (value < lowest.value) lowest = { value, name };
  if (value < MIN) failures.push(`${name} is ${value.toFixed(2)}:1`);
}

const TEXT = ['fg', 'fg-2', 'fg-3', 'fg-4', 'accent'];
for (const [theme, vars] of Object.entries(themes)) {
  for (const ground of ['bg', 'surface', 'surface-2']) for (const text of TEXT) check(theme, vars, text, ground);
  for (const text of ['fg', 'fg-2']) for (const ground of ['bg', 'surface']) check(theme, vars, text, ground, true);
  check(theme, vars, 'btn-fg', 'btn');
  check(theme, vars, 'err', 'surface');
  check(theme, vars, 'err', 'err-bg');
  for (const panel of panels) {
    const scope = { ...vars, ...collect(panel) };
    const where = `${theme} ${panel}`;
    for (const ground of ['bg', 'disc', 'surface', 'surface-2']) {
      for (const text of TEXT) check(where, scope, text, ground);
      // Inside a panel only main text sits on a wash (secondary buttons and links that look like pills).
      check(where, scope, 'fg', ground, true);
    }
    check(where, scope, 'btn-fg', 'btn');
  }
}

// Every project has its own ground and its alternate.
for (const file of readdirSync(new URL('../src/content/projects/', import.meta.url))) {
  const source = readFileSync(new URL(`../src/content/projects/${file}`, import.meta.url), 'utf8');
  const slug = /slug:\s*["']([^"']+)["']/.exec(source)?.[1];
  if (!slug || /visibility:\s*["']hide["']/.test(source)) continue;
  for (const name of [slug, `${slug}-alt`]) if (!panels.includes(`.tint-${name}`)) failures.push(`palettes.css has no .tint-${name}`);
}

if (panels.length < 2) failures.push('no panels found in globals.css: the check is not reading the file');
if (failures.length) {
  console.error(`Contrast check failed:\n  ${failures.join('\n  ')}`);
  process.exit(1);
}
console.log(`Contrast: ${checked} text pairs pass AA across ${panels.length} panels and both themes. Lowest is ${lowest.value.toFixed(2)}:1 (${lowest.name}).`);
