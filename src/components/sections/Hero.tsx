import type { ProjectCard } from '@/content/projects';
import { tintClass } from '@/content/showcase';
import ButtonLink from '@/components/ui/Button';
import ProductShot from '@/components/ui/ProductShot';
import { CONTAINER, LEAD } from '@/components/ui/styles';

// The home page's first view: what we do, in one very large line, with real screens that fly up around it and leave at
// their own speeds as the page scrolls. The heading is server text and never hidden, so it is the largest paint.

// Where each screen stands, from a phone up (`max-lg`) and on a desktop, with how it arrives and how far it drifts.
const PLACES = [
  { at: 'max-lg:left-[-8%] max-lg:top-[4%] max-lg:w-[66%] lg:right-[21%] lg:top-[5%] lg:w-[27%]', lean: '-rotate-6', delay: 0.1, drift: '-7rem', turn: '4deg', spin: '-24deg' },
  { at: 'max-lg:right-[-12%] max-lg:top-[0%] max-lg:w-[62%] lg:right-[-6%] lg:top-[9%] lg:w-[29%]', lean: 'rotate-[5deg]', delay: 0.22, drift: '-14rem', turn: '-5deg', spin: '22deg' },
  { at: 'max-lg:left-[-10%] max-lg:top-[46%] max-lg:w-[60%] lg:right-[24%] lg:bottom-[-5%] lg:w-[25%]', lean: 'rotate-[4deg]', delay: 0.34, drift: '-20rem', turn: '6deg', spin: '18deg' },
  { at: 'max-lg:right-[8%] max-lg:top-[22%] max-lg:w-[33%] lg:right-[10%] lg:top-[33%] lg:w-[13.5%]', lean: '-rotate-3', delay: 0.5, drift: '-26rem', turn: '-7deg', spin: '-16deg' },
  { at: 'max-lg:right-[-16%] max-lg:top-[62%] max-lg:w-[58%] lg:right-[-7%] lg:bottom-[-3%] lg:w-[26%]', lean: '-rotate-[7deg]', delay: 0.42, drift: '-11rem', turn: '3deg', spin: '-20deg' },
];

export default function Hero({ tiles }: { tiles: ProjectCard[] }) {
  return (
    <section aria-labelledby="hero-heading" className="sheet tint-cobalt z-[5]">
      <div className={`${CONTAINER} relative pt-[clamp(2.8rem,6vw,6rem)] lg:flex lg:min-h-[calc(100svh-var(--header))] lg:flex-col lg:justify-center lg:py-16`}>
        <div className="relative z-10 lg:w-[62%]">
          <h1 id="hero-heading" className="t1 drop">
            Software That Runs Your Business
          </h1>
          <p className={`${LEAD} mt-7 lg:max-w-[40ch]`}>
            We make business software products, and build custom systems for companies in Ethiopia and abroad: ERP,
            online stores, websites and AI tools.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="/products">Explore the Products</ButtonLink>
            <ButtonLink href="/contact" ghost>
              Start a Project
            </ButtonLink>
          </div>
        </div>

        <div aria-hidden="true" className="relative -mx-[var(--gutter)] mt-10 h-[108vw] sm:h-[80vw] lg:absolute lg:inset-0 lg:mx-0 lg:mt-0 lg:h-auto">
          {tiles.map((tile, i) => {
            const { at, lean, delay, drift, turn, spin } = PLACES[i % PLACES.length];
            return (
              <div key={tile.slug} className={`drift absolute ${at}`} style={{ '--drift': drift, '--turn': turn } as React.CSSProperties}>
                <div className="land" style={{ '--d': `${delay}s`, '--spin': spin } as React.CSSProperties}>
                  <div className={`${tintClass(tile.tint)} ${lean}`}>
                    <ProductShot image={(tile.shot ?? tile.phones[0])!} alt="" eager />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
