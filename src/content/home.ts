import { cardBySlug, getProjectBySlug, getProjectsInSection, toCard, type ProjectCard } from './projects';

// The client stories the home page shows as tiles, by slug. A slug that is hidden or missing fails the build instead of
// leaving a gap. The rest of /work follows them as bars. PrintOnline stays featured (Kidus, 2026-11-04).
const FEATURED_WORK = ['revax-export', 'apex-exam-center', 'printonline-et', 'senior-academy', 'pavilion-360', 'revax-store'];

// The screens that land in the home page's first view, from the back to the front.
const HERO_TILES = ['versa-estate', 'revax-export', 'printonline-et', 'senior-academy', 'revax-addis'];

// The strip of screens under the heading of the other main pages. Each page shows different projects, and never the
// ones its own first tiles show.
const PAGE_TILES = {
  work: ['pavilion-360', 'oskaz-ecommerce', 'live-addis', 'tamem-kitfo', 'pana-sport', 'minab-clothing'],
  services: ['printonline-et', 'apex-exam-center', 'versa-estate', 'revax-store', 'pana-sport', 'revax-export'],
  about: ['versa-rent', 'senior-academy', 'versa-fx', 'revax-export', 'safeframe', 'oskaz-ecommerce'],
};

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

export function moreWork(): ProjectCard[] {
  return getProjectsInSection('work')
    .filter((project) => !FEATURED_WORK.includes(project.slug))
    .map(toCard);
}

// The client projects that fall into stacks in the home page's scene, and how much there is of each kind of work. The
// numbers are counted from the project files, so they are always true.
export function sceneProjects(): { slug: string; title: string; href: string; picture: string }[] {
  return getProjectsInSection('work')
    .filter((project) => project.kind === 'client')
    .map(toCard)
    .map(({ slug, title, href, shot, phones }) => ({ slug, title, href, picture: (shot ?? phones[0]).src }));
}

export function counts() {
  return { products: getProjectsInSection('products').length, clientProjects: sceneProjects().length };
}
