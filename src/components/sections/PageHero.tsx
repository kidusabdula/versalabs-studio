import { Disc } from '@/components/ui/ProductShot';
import { CONTAINER, DISPLAY, EYEBROW, LEAD, PANEL, PANEL_PAD } from '@/components/ui/styles';

// The first view of every page that isn't a project: one ink panel with the page's name in two flat tones, a line on
// what is here, and room for a control on the right. Text only and rendered on the server with no entrance animation,
// so the heading paints with the HTML.
export default function PageHero({
  eyebrow,
  title,
  accent,
  text,
  aside,
  children,
}: {
  eyebrow: string;
  title: string;
  // The end of the heading, in the panel's accent colour.
  accent?: string;
  text: string;
  aside?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className={`${CONTAINER} pt-3`}>
      <div className={`${PANEL} ink`}>
        <Disc className="-top-[40%] -right-[14%] w-[58%] min-w-[340px]" />
        <div className={`relative ${PANEL_PAD} grid gap-12 pt-14 pb-14 md:pt-24 md:pb-20 lg:grid-cols-12 lg:items-end`}>
          <div className={aside ? 'lg:col-span-8' : 'lg:col-span-10'}>
            <span className={EYEBROW}>{eyebrow}</span>
            <h1 className={`${DISPLAY} mt-5`}>
              {title}
              {accent && <span className="text-accent"> {accent}</span>}
            </h1>
            <p className={`${LEAD} mt-7`}>{text}</p>
            {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
          </div>
          {aside && <div className="lg:col-span-4">{aside}</div>}
        </div>
      </div>
    </header>
  );
}
