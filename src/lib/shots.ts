import type { GalleryImage, Project } from '@/content/schema';

// Which pictures are left for a project page's gallery once its lead and its features have shown theirs. What leads
// the page is set in src/content/showcase.ts. Wide mockups (a screen tilted on a coloured backdrop) stay out of the
// gallery: the plain screens show the same pages, larger and readable.

export function isPortrait(image: Pick<GalleryImage, 'width' | 'height'>) {
  return image.height > image.width;
}

// A phone standing in front of a desktop shot is cropped by the panel's edge, so it still appears in the gallery; the
// shot itself, and phones that lead on their own, are shown whole and don't repeat.
export function galleryRest(project: Project, lead: { shot?: GalleryImage; phones: GalleryImage[] }): GalleryImage[] {
  const shown = lead.shot ? [lead.shot] : lead.phones;
  const used = new Set([...shown.map((image) => image.src), ...project.features.map((feature) => feature.image)]);
  return project.gallery.filter((image) => !used.has(image.src) && (image.kind === 'screen' || isPortrait(image)));
}
