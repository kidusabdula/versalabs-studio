import type { ProjectCard } from '@/content/projects';
import { tintClass } from '@/content/showcase';
import ProductShot from '@/components/ui/ProductShot';

// A row of real screens, each on its project's own colour, that slides sideways as the page scrolls. It stands under
// the heading of the main pages. Decorative: each project is named and linked elsewhere.
export default function ScreenStrip({ tiles }: { tiles: ProjectCard[] }) {
  return (
    <div aria-hidden="true" className="overflow-clip">
      <div className="strip flex w-max gap-3 pl-[var(--gutter)] sm:gap-5">
        {tiles.map((tile, i) => (
          <div
            key={tile.slug}
            className={`${tintClass(tile.tint)} land relative h-[46vw] w-[64vw] shrink-0 overflow-clip rounded-t-[var(--round)] bg-background sm:h-[16rem] sm:w-[24rem] lg:h-[clamp(15rem,21vw,23rem)] lg:w-[clamp(24rem,33vw,36rem)]`}
            style={{ '--d': `${0.05 + i * 0.08}s`, '--spin': '6deg' } as React.CSSProperties}
          >
            {tile.shot ? (
              <div className="absolute top-[13%] left-[9%] w-[100%]">
                <ProductShot image={tile.shot} alt="" eager={i < 3} />
              </div>
            ) : (
              <div className="absolute inset-x-[10%] top-[11%] flex justify-center gap-4">
                {tile.phones.slice(0, 2).map((phone) => (
                  <div key={phone.src} className="w-[42%]">
                    <ProductShot image={phone} alt="" eager={i < 3} />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
