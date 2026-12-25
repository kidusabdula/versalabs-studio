import { ImageResponse } from 'next/og';
import type { Project } from '@/content/schema';
import { KIND_LABEL, STATUS_LABEL } from '@/content/labels';
import { SHOWCASE, type Tint } from '@/content/showcase';
import { SITE_NAME } from '@/lib/site';

export const OG_SIZE = { width: 1200, height: 630 };

// Each panel colour as [ground, circle, text, secondary text]. The card is drawn without the site's CSS, so the values
// from src/app/globals.css are repeated here; scripts/check-contrast.mjs fails if the two drift apart.
const PANELS: Record<Tint, [string, string, string, string]> = {
  ink: ['#0d0d0f', '#18191e', '#ffffff', '#d6d8de'],
  cobalt: ['#1f4dff', '#173fe0', '#ffffff', '#eaefff'],
  navy: ['#0b1d44', '#142c62', '#ffffff', '#d3def5'],
  green: ['#0b6b57', '#095948', '#ffffff', '#dcf3ec'],
  rose: ['#c81e45', '#ae1639', '#ffffff', '#ffe9ee'],
  violet: ['#5b3df5', '#4a2ddb', '#ffffff', '#ece8ff'],
  lime: ['#b9e769', '#a8da52', '#0d0d0f', '#28320f'],
  amber: ['#ffb938', '#f7a81a', '#0d0d0f', '#3a2904'],
  orange: ['#ff8038', '#f56d20', '#0d0d0f', '#351500'],
  lemon: ['#ffee82', '#f8e15f', '#0d0d0f', '#35300c'],
  sky: ['#bfe0ff', '#a6d2fb', '#0d0d0f', '#1b3048'],
  stone: ['#dbe2ec', '#cbd5e3', '#0d0d0f', '#30333c'],
};

// The social card for a project: its own panel, with the facts that matter in a link preview (title, one line on what
// it is, type, status and year). Generated at build time from the project file, like the page itself.
export function projectOgImage(project: Project | undefined) {
  const title = project?.title ?? SITE_NAME;
  const subtitle = project?.subtitle ?? '';
  // A client's work carries no status, like its tile on the site.
  const facts = project
    ? [KIND_LABEL[project.kind], ...(project.section === 'products' ? [STATUS_LABEL[project.status]] : []), project.year].join('  ·  ')
    : '';
  const [ground, disc, text, secondary] = PANELS[(project && SHOWCASE[project.slug]?.tint) ?? 'ink'];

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
        <div style={{ display: 'flex', fontSize: 30, color: secondary }}>{SITE_NAME}</div>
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
