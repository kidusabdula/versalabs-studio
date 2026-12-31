import type { ProjectCard } from '@/content/projects';
import { tintClass } from '@/content/showcase';
import ButtonLink from '@/components/ui/Button';
import ChatButtons from '@/components/ui/ChatButtons';
import ProductShot from '@/components/ui/ProductShot';
import { CONTAINER, LEAD } from '@/components/ui/styles';

// The home page's first view: what we do, in one very large line, how to reach us, and a level row of our products
// standing on the sheet's lower edge. Screens are never tilted or piled up (Kidus, 2026-12-31). The heading is server
// text and never hidden, so it is the largest paint.
export default function Hero({ tiles }: { tiles: ProjectCard[] }) {
  return (
    <section aria-labelledby="hero-heading" className="sheet tint-cobalt z-[5]">
      <div className={`${CONTAINER} pt-[clamp(2.8rem,5vw,5rem)]`}>
        <h1 id="hero-heading" className="t1 drop max-w-[14ch]">
          Software That Runs Your Business
        </h1>
        <div className="mt-7 flex flex-col gap-9 lg:mt-9 lg:flex-row lg:items-end lg:justify-between lg:gap-14">
          <p className={`${LEAD} lg:max-w-[40ch]`}>
            We make business software products, and build custom systems for companies in Ethiopia and abroad: ERP,
            online stores, websites and AI tools.
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <ButtonLink href="/products">Explore the Products</ButtonLink>
            <ChatButtons />
          </div>
        </div>
        <div aria-hidden="true" className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16 lg:gap-7">
          {tiles.map((tile, i) => (
            <div key={tile.slug} className={`${tintClass(tile.tint)} land bg-transparent ${i > 0 ? 'max-md:hidden' : ''}`} style={{ '--d': `${i * 0.08}s` } as React.CSSProperties}>
              <ProductShot image={(tile.shot ?? tile.phones[0])!} alt="" eager className="!rounded-b-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
