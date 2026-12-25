import type { ProjectKind, ProjectStatus } from './schema';

// One mapping for project badges on the home page, the listings and the project pages, so a status or kind always
// reads and looks the same.

export const KIND_LABEL: Record<ProjectKind, string> = {
  product: 'Product',
  client: 'Client Project',
  internal: 'Studio Build',
  research: 'Research',
};

// What a status badge says. There are two (Kidus, 2026-11-02): it is out, or it is coming soon. Nothing in between.
export const STATUS_LABEL: Record<ProjectStatus, string> = {
  Production: 'In Production',
  'Coming Soon': 'Coming Soon',
};

// Statuses for software that isn't released yet. A product in one of these with no public demo offers "Get
// Notified" instead of "Request a Demo".
export const IN_DEVELOPMENT: ProjectStatus[] = ['Coming Soon'];

// The one call to action on a page, decided by what the visitor can actually do next
// (docs/05-CONTENT-TONE-GUIDE.md):
// - a product with a public demo: try it;
// - a product that hasn't shipped and has no demo: hear when it does;
// - a product in production: ask for a demo;
// - client work: start a similar project.
// The contact form reads `topic` and `interest` to start the message for them.
export interface CallToAction {
  label: string;
  href: string;
  external: boolean;
}

export function callToAction(project: {
  slug: string;
  section: 'work' | 'products';
  status: ProjectStatus;
  links: { live?: string };
}): CallToAction {
  if (project.section === 'work') {
    return { label: 'Start a Similar Project', href: `/contact?topic=${project.slug}&interest=similar`, external: false };
  }
  if (project.links.live) return { label: 'Try the Live Demo', href: project.links.live, external: true };
  if (IN_DEVELOPMENT.includes(project.status)) {
    return { label: 'Get Notified', href: `/contact?topic=${project.slug}&interest=notify`, external: false };
  }
  return { label: 'Request a Demo', href: `/contact?topic=${project.slug}&interest=demo`, external: false };
}

// One line on availability, under the status on a product page, unless the product file says it more exactly
// (`availability`).
export const AVAILABILITY: Record<ProjectStatus, string> = {
  Production: 'Available now, and running for businesses today.',
  'Coming Soon': 'Coming soon. It is close to launch.',
};
