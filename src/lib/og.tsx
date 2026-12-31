import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import type { Project } from '@/content/schema';
import { KIND_LABEL, STATUS_LABEL } from '@/content/labels';
import { SITE_NAME } from '@/lib/site';

export const OG_SIZE = { width: 1200, height: 630 };

// The card is drawn without the site's CSS, so it reads the project's colours from the stylesheet itself: ground,
// circle, text, secondary text and button. Cards are made at build time, when the source is on disk.
const PALETTES = readFileSync(join(process.cwd(), 'src/app/palettes.css'), 'utf8');
function palette(tint: string) {
  const rule = new RegExp(`\\.tint-${tint.replace(/[^a-z0-9-]/g, '')} \\{([^}]+)\\}`).exec(PALETTES)?.[1];
  if (!rule) throw new Error(`palettes.css has no colours for "${tint}"`);
  const read = (name: string) => new RegExp(`--${name}: ([^;]+);`).exec(rule)![1];
  return { ground: read('bg'), disc: read('disc'), text: read('fg'), secondary: read('fg-2'), button: read('btn') };
}

// The card itself: a panel in one palette with a large title, a line under it and a last line of facts.
export function ogCard({ title, subtitle, facts, tint }: { title: string; subtitle: string; facts: string; tint: string }) {
  const { ground, disc, text, secondary, button } = palette(tint);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: ground,
          color: text,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', right: -180, bottom: -340, width: 820, height: 820, borderRadius: 410, background: disc, display: 'flex' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 30, color: secondary }}>
          <div style={{ width: 26, height: 26, borderRadius: 13, background: button, display: 'flex' }} />
          {SITE_NAME}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: title.length > 24 ? 80 : 108, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
            {title}
          </div>
          {subtitle && (
            <div style={{ display: 'flex', marginTop: 26, fontSize: 38, color: secondary, lineHeight: 1.25, maxWidth: 940 }}>
              {subtitle}
            </div>
          )}
        </div>
        <div style={{ display: 'flex', fontSize: 28, color: secondary }}>{facts}</div>
      </div>
    ),
    OG_SIZE,
  );
}

// The social card for a project: its own panel, with the facts that matter in a link preview (title, one line on what
// it is, type, status and year). Generated at build time from the project file, like the page itself.
export function projectOgImage(project: Project | undefined) {
  const title = project?.title ?? SITE_NAME;
  const subtitle = project?.subtitle ?? '';
  // A client's work carries no status, like its tile on the site.
  const facts = project
    ? [KIND_LABEL[project.kind], ...(project.section === 'products' ? [STATUS_LABEL[project.status]] : []), project.year].join('  ·  ')
    : '';
  return ogCard({ title, subtitle, facts, tint: project?.slug ?? 'ink' });
}
