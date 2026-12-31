import { cardBySlug, getProjectBySlug, getProjectsInSection, toCard, type ProjectCard } from './projects';

// The client stories the home page shows as tiles, by slug: two large, then three. A slug that is hidden or missing
// fails the build instead of leaving a gap. The rest of /work follows them as a list. PrintOnline stays featured
// (Kidus, 2026-11-04); Revax, Apex and Senior Academy joined on 2026-12-25.
const FEATURED_WORK = ['revax-addis', 'apex-exam-center', 'printonline-et', 'senior-academy', 'pavilion-360'];

// The four pictures in the home page's first view, two to a column.
const HERO_TILES = ['versa-estate', 'senior-academy', 'revax-addis', 'versa-rent'];

// The same four places in the first view of the other main pages. Each page shows different projects, and never the ones
// its own first tiles show.
const PAGE_TILES = {
  work: ['pavilion-360', 'oskaz-ecommerce', 'tamem-kitfo', 'live-addis'],
  services: ['printonline-et', 'pana-sport', 'revax-addis', 'minab-clothing'],
  about: ['versa-fx', 'versa-ops', 'versa-rent', 'safeframe'],
};

// Small pictures for the home page's list of further work: 288 by 192, cut from the top of each project's desktop
// screen. Images are served as they are, so the full screens would be far too heavy here. A project without one shows
// its initial.
const THUMBS: Readonly<Record<string, string>> = {
  'revax-export': '/images/thumbs/revax-export.webp',
  'oskaz-ecommerce': '/images/thumbs/oskaz-ecommerce.webp',
  'live-addis': '/images/thumbs/live-addis.webp',
  'pana-sport': '/images/thumbs/pana-sport.webp',
  'tamem-kitfo': '/images/thumbs/tamem-kitfo.webp',
  'unlock-ethiopia-potential': '/images/thumbs/unlock-ethiopia-potential.webp',
  'minab-clothing': '/images/thumbs/minab-clothing.webp',
};

export type ListedWork = ProjectCard & { thumb?: string };

function visible(slug: string, where: string) {
  const project = getProjectBySlug(slug);
  if (!project) throw new Error(`${where} names "${slug}", but no visible project has that slug.`);
  return project;
}

export function heroTiles(): ProjectCard[] {
  return HERO_TILES.map((slug) => toCard(visible(slug, 'HERO_TILES')));
}

export function pageTiles(page: keyof typeof PAGE_TILES): ProjectCard[] {
  return PAGE_TILES[page].map(cardBySlug);
}

export function featuredWork(): ProjectCard[] {
  return FEATURED_WORK.map((slug) => {
    const project = visible(slug, 'FEATURED_WORK');
    if (project.section !== 'work') throw new Error(`FEATURED_WORK names "${slug}", which is not client work.`);
    return toCard(project);
  });
}

export function moreWork(): ListedWork[] {
  return getProjectsInSection('work')
    .filter((project) => !FEATURED_WORK.includes(project.slug))
    .map((project) => ({ ...toCard(project), thumb: THUMBS[project.slug] }));
}
