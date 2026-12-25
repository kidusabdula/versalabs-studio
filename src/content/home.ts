import { getProjectBySlug, getProjectsInSection, toCard, type ProjectCard } from './projects';

// The client stories the home page shows as tiles, by slug: two large, then three. A slug that is hidden or missing
// fails the build instead of leaving a gap. The rest of /work follows them as a list. PrintOnline stays featured
// (Kidus, 2026-11-04); Revax, Apex and Senior Academy joined on 2026-12-25.
const FEATURED_WORK = ['revax-addis', 'apex-exam-center', 'printonline-et', 'senior-academy', 'pavilion-360'];

// The four pictures in the home page's first view, two to a column.
const HERO_TILES = ['versa-estate', 'senior-academy', 'revax-addis', 'versa-rent'];

function visible(slug: string, where: string) {
  const project = getProjectBySlug(slug);
  if (!project) throw new Error(`${where} names "${slug}", but no visible project has that slug.`);
  return project;
}

export function heroTiles(): ProjectCard[] {
  return HERO_TILES.map((slug) => toCard(visible(slug, 'HERO_TILES')));
}

export function featuredWork(): ProjectCard[] {
  return FEATURED_WORK.map((slug) => {
    const project = visible(slug, 'FEATURED_WORK');
    if (project.section !== 'work') throw new Error(`FEATURED_WORK names "${slug}", which is not client work.`);
    return toCard(project);
  });
}

export function moreWork(): ProjectCard[] {
  return getProjectsInSection('work')
    .filter((project) => !FEATURED_WORK.includes(project.slug))
    .map(toCard);
}
