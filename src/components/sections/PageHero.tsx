import type { ProjectCard } from '@/content/projects';
import ScreenStrip from '@/components/sections/ScreenStrip';
import { CONTAINER, LEAD } from '@/components/ui/styles';
import { tintClass, type Tint } from '@/content/showcase';

// The first view of every page that isn't a project: a full-width sheet with the page's name very large, a line on what
// is here, and under them a control (`aside`) or a moving strip of real screens (`tiles`). The heading is server text
// and never hidden, so it is the largest paint.
export default function PageHero({
  title,
  text,
  tint = 'cobalt',
  aside,
  tiles,
  children,
}: {
  title: string;
  text: string;
  tint?: Tint;
  aside?: React.ReactNode;
  tiles?: ProjectCard[];
  children?: React.ReactNode;
}) {
  return (
    <header className={`sheet ${tintClass(tint)}`}>
      <div className={`${CONTAINER} pt-[clamp(3rem,7vw,7rem)] ${tiles ? 'pb-[clamp(2.5rem,4.5vw,4.5rem)]' : 'pb-[clamp(3.5rem,7vw,7rem)]'}`}>
        <h1 className={`${title.length > 16 ? 't2 max-w-[16ch] lg:!text-[clamp(3.4rem,6.6vw,7.4rem)]' : 't1 max-w-[13ch]'} drop`}>{title}</h1>
        <div className="mt-8 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <p className={LEAD}>{text}</p>
          {children && <div className="flex shrink-0 flex-wrap gap-3">{children}</div>}
        </div>
        {aside && <div className="mt-10">{aside}</div>}
      </div>
      {tiles && <ScreenStrip tiles={tiles} />}
    </header>
  );
}
