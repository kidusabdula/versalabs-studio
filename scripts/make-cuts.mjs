// Makes the small pictures that cards and heroes use, from the full screens named in src/content/showcase.ts: one copy
// per picture in public/images/cuts/, and src/content/cuts.json, which maps each full picture to its copy. Images are served as they are (next.config.ts), so
// a card would otherwise download the full screen.
//
// Run: node scripts/make-cuts.mjs, after changing showcase.ts or one of its pictures. Commit what it writes.

import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { SHOWCASE } from '../src/content/showcase.ts';

const require = createRequire(import.meta.url);
const sharp = createRequire(require.resolve('next/package.json'))('sharp');
const root = fileURLToPath(new URL('..', import.meta.url));
const out = `${root}public/images/cuts/`;
if (existsSync(out)) rmSync(out, { recursive: true });
mkdirSync(out, { recursive: true });

const WIDTH = { shot: 960, phone: 420 };

const cuts = {};
for (const [slug, { shot, phones = [] }] of Object.entries(SHOWCASE)) {
  for (const [src, width] of [...(shot ? [[shot, WIDTH.shot]] : []), ...phones.map((phone) => [phone, WIDTH.phone])]) {
    const name = `${slug}-${src.split('/').at(-1)}`;
    const info = await sharp(`${root}public${src}`)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78, effort: 6 })
      .toFile(out + name);
    cuts[src] = { src: `/images/cuts/${name}`, width: info.width, height: info.height };
  }
}

writeFileSync(
  `${root}src/content/cuts.json`,
  `${JSON.stringify({ cuts }, null, 2)}\n`,
);
console.log(`Made ${Object.keys(cuts).length} pictures.`);
