'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

// The home page's one big moment: small real screens from every client project drift in, gather into the VersaLabs mark,
// then fall into one stack per project, and each stack is a link to that project's story.
//
// The links and their names are ordinary HTML in a grid; the canvas only draws the screens, over the same grid. The
// scroll position alone decides what is drawn, so it runs backwards too. With no script, or with reduced motion, there
// is no canvas and no pinning: each link shows its picture (`.scene` in src/app/globals.css). Focusing a link moves
// everything to its stack at once, so nobody tabs to something they can't see. The links carry an aria-label because the
// visible names are hidden until the stacks land.

export interface SceneAtlas {
  src: string;
  width: number;
  height: number;
  cols: number;
  slugs: string[];
}

export interface SceneProject {
  slug: string;
  title: string;
  href: string;
  picture: string;
}

// The mark's three facets, in Logo.tsx's own coordinates (a 72 by 66 box from 14,18).
const FACETS = [
  [[14, 18], [36, 18], [50, 43.67], [50, 84]],
  [[64, 18], [86, 18], [50, 84], [50, 43.67]],
  [[50, 43.67], [57, 30.84], [50, 59.67]],
];

const inside = (x: number, y: number, polygon: number[][]) => {
  let hit = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
};
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
// Falls, touches down and settles.
const fall = (t: number) => (t < 0.8 ? (t / 0.8) ** 2 : 1 - 0.05 * Math.sin(((t - 0.8) / 0.2) * Math.PI));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
// The same "random" numbers on every visit.
const noise = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

interface Sprite {
  cell: number; // its picture in the sheet
  pile: number;
  layer: number;
  sx: number; sy: number; sr: number; // scattered
  mx: number; my: number; // in the mark
  px: number; py: number; pr: number; // in its stack
  late: number;
}

export default function Scene({ projects, atlas }: { projects: SceneProject[]; atlas: SceneAtlas }) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const root = section.current!;
    const board = stage.current!;
    const surface = canvas.current!;
    const pen = surface.getContext('2d');
    if (!pen) return;

    const image = new window.Image();
    let sheet: HTMLCanvasElement | undefined;
    let sprites: Sprite[] = [];
    let width = 0;
    let height = 0;
    let small = 0; // a screen's width in the mark
    let large = 0; // and in a stack
    let shown = 0;
    let frame = 0;
    let visible = false;
    let focused = false;

    const build = () => {
      width = board.clientWidth;
      height = board.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      surface.width = Math.round(width * ratio);
      surface.height = Math.round(height * ratio);
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);

      const box = board.getBoundingClientRect();
      const piles = [...board.querySelectorAll<HTMLElement>('[data-stack]')].map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, bottom: r.top - box.top + r.height, width: r.width, height: r.height };
      });
      if (!piles.length || !width) return;
      const wide = width >= 1024;
      const title = board.querySelector('h2 > span')!.getBoundingClientRect();
      const words = { right: title.right - box.left + 90, bottom: title.bottom - box.top + 60 };

      // The mark: as tall as the free space allows, right of the heading on a desktop and under it on a phone.
      const top = wide ? height * 0.09 : height * 0.3;
      const scale = Math.min((height * (wide ? 0.82 : 0.58)) / 66, (width * (wide ? 0.46 : 0.84)) / 72);
      const left = wide ? width * 0.96 - 72 * scale : (width - 72 * scale) / 2;
      const stepX = scale * (wide ? 4.3 : 5.4);
      const stepY = stepX * 0.66;
      small = stepX * 0.93;
      large = Math.min(piles[0].width * 0.86, (piles[0].height * 0.74) / 0.625);

      const spots: [number, number][] = [];
      for (let y = 18 * scale + stepY / 2; y < 84 * scale; y += stepY) {
        for (let x = 14 * scale + stepX / 2; x < 86 * scale; x += stepX) {
          if (FACETS.some((facet) => inside(x / scale, y / scale, facet))) spots.push([left + x - 14 * scale, top + y - 18 * scale]);
        }
      }
      const perPile = Math.ceil(spots.length / piles.length);
      const lift = Math.min(4, (piles[0].height * 0.22) / perPile);
      sprites = spots
        .map(([mx, my], i): Sprite => {
          // Dealt like cards: every run of twelve holds each project once, in an order that keeps neighbours different.
          const pile = (i * 5 + Math.floor(i / piles.length)) % piles.length;
          const sx = noise(i) * width * 1.3 - width * 0.15;
          const sy = noise(i + 500) * height * 1.5 - height * 0.1;
          // The heading keeps its space: nothing drifts across it.
          const over = sx < words.right && sy < words.bottom;
          return {
            pile, mx, my, layer: 0,
            cell: atlas.slugs.indexOf(projects[pile].slug),
            sx,
            sy: over ? sy + words.bottom + height * 0.12 : sy,
            sr: (noise(i + 900) - 0.5) * 2.4,
            px: 0, py: 0, pr: 0,
            late: noise(i + 1300),
          };
        });
      const heights = piles.map(() => 0);
      for (const sprite of sprites) {
        const { x, bottom } = piles[sprite.pile];
        sprite.layer = heights[sprite.pile]++;
        sprite.px = x + (noise(sprite.mx + sprite.my) - 0.5) * large * 0.07;
        sprite.py = bottom - large * 0.3125 - 4 - sprite.layer * lift;
        sprite.pr = (noise(sprite.my * 3 + sprite.mx) - 0.5) * 0.16;
      }
      sprites.sort((a, b) => a.layer - b.layer);
    };

    const draw = (time: number) => {
      frame = 0;
      if (!visible || !motion.matches || !sheet) return;
      const box = root.getBoundingClientRect();
      const goal = focused ? 1 : clamp((parseFloat(getComputedStyle(board).top) - box.top) / (box.height - height));
      shown += (goal - shown) * (focused ? 0.3 : 0.16);
      if (Math.abs(goal - shown) < 0.0004) shown = goal;

      pen.clearRect(0, 0, width, height);
      for (const s of sprites) {
        const gather = ease(clamp((shown - 0.02 - s.late * 0.1) / 0.24));
        const drop = clamp((shown - 0.5 - s.late * 0.12 - s.layer * 0.004) / 0.24);
        const down = fall(drop);
        const across = ease(drop);
        const float = (1 - gather) * 14;
        const x = mix(mix(s.sx, s.mx, gather), s.px, across) + Math.sin(time / 1700 + s.late * 9) * float;
        const y = mix(mix(s.sy, s.my, gather) + Math.cos(time / 1400 + s.late * 7) * float, s.py, down);
        const w = mix(mix(small * 1.9, small, gather), large, across);
        const h = w * 0.625;
        pen.save();
        pen.translate(x, y);
        pen.rotate(mix(s.sr * (1 - gather), s.pr, across) + Math.sin(drop * Math.PI) * (s.late - 0.5) * 2.6);
        pen.drawImage(sheet, (s.cell % atlas.cols) * atlas.width, Math.floor(s.cell / atlas.cols) * atlas.height, atlas.width, atlas.height, -w / 2, -h / 2, w, h);
        pen.restore();
      }
      const landed = shown > 0.8;
      if (board.dataset.landed !== String(landed)) board.dataset.landed = String(landed);
      frame = requestAnimationFrame(draw);
    };
    const wake = () => {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    };

    image.onload = () => {
      // Round each picture's corners once, on a copy of the sheet.
      sheet = document.createElement('canvas');
      sheet.width = image.width;
      sheet.height = image.height;
      const copy = sheet.getContext('2d')!;
      copy.beginPath();
      atlas.slugs.forEach((_, i) => copy.roundRect((i % atlas.cols) * atlas.width + 1, Math.floor(i / atlas.cols) * atlas.height + 1, atlas.width - 2, atlas.height - 2, 14));
      copy.clip();
      copy.drawImage(image, 0, 0);
      build();
      wake();
    };

    // The sheet is only fetched when the scene is a screen away.
    const watch = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && motion.matches && !image.src) image.src = atlas.src;
        wake();
      },
      { rootMargin: '60% 0px' },
    );
    watch.observe(root);
    const resize = new ResizeObserver(() => {
      build();
      wake();
    });
    resize.observe(board);
    const onFocus = (event: FocusEvent) => {
      focused = event.type === 'focusin' && (event.target as HTMLElement).matches(':focus-visible');
      wake();
    };
    root.addEventListener('focusin', onFocus);
    root.addEventListener('focusout', onFocus);
    motion.addEventListener('change', wake);

    return () => {
      cancelAnimationFrame(frame);
      visible = false;
      watch.disconnect();
      resize.disconnect();
      root.removeEventListener('focusin', onFocus);
      root.removeEventListener('focusout', onFocus);
      motion.removeEventListener('change', wake);
    };
  }, [atlas, projects]);

  return (
    <section ref={section} aria-labelledby="scene" className="scene tint-ink relative z-[4] -mt-[var(--big)] rounded-b-[var(--big)] bg-background text-foreground">
      <div ref={stage} className="scene-stage flex flex-col overflow-clip px-[var(--gutter)] pt-[calc(var(--big)+1.6rem)] pb-6 lg:pt-[calc(var(--big)+2rem)]">
        <h2 id="scene" className="t2 relative z-10 max-w-[13ch] lg:max-w-[12ch]">
          <span className="inline-block">Every Piece Is a Real Project</span>
        </h2>
        <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
        <ul className="relative mt-6 grid flex-1 grid-cols-3 gap-x-3 gap-y-3 sm:grid-cols-4 lg:mt-4 lg:grid-cols-6 lg:gap-x-6 lg:gap-y-4">
          {projects.map((project) => (
            <li key={project.slug} className="flex min-h-0">
              <Link href={project.href} aria-label={project.title} className="stack group flex min-h-0 w-full flex-col rounded-2xl">
                <span data-stack className="relative block min-h-[4.5rem] flex-1">
                  <Image src={project.picture} alt="" fill sizes="200px" loading="lazy" className="stack-still rounded-xl object-contain object-bottom" />
                </span>
                <span className="stack-name mt-2.5 block min-h-[2.3em] text-center text-[0.86rem] font-bold leading-[1.15] tracking-[-0.015em] underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-current sm:text-[1rem] lg:text-[1.1rem]">
                  {project.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
