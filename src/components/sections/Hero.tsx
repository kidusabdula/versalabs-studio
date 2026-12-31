import Link from 'next/link';
import type { ProjectCard } from '@/content/projects';
import ButtonLink from '@/components/ui/Button';
import ChatButtons from '@/components/ui/ChatButtons';
import ProductShot from '@/components/ui/ProductShot';
import { CONTAINER, LEAD } from '@/components/ui/styles';

// The home page's first view: what we do, in one very large line, how to reach us, and one of our products shown
// whole, at the page's full width (its phone screen on a phone). Never a row of small screens, cut off, tilted or piled
// up (Kidus, 2026-12-31). The heading is server text and never hidden.
export default function Hero({ product }: { product: ProjectCard }) {
  return (
    <section aria-labelledby="hero-heading" className="sheet tint-cobalt z-[5]">
      <div className={`${CONTAINER} pt-[clamp(2.8rem,5vw,5rem)] pb-[clamp(2.8rem,5vw,5rem)]`}>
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
        <Link
          href={product.href}
          className={`land mt-12 block lg:mt-16 ${product.phones[0] ? 'max-sm:mx-auto max-sm:w-[66%]' : ''}`}
        >
          {product.phones[0] && <ProductShot image={product.phones[0]} eager className="sm:hidden" />}
          <ProductShot image={product.shot!} eager className={product.phones[0] ? 'max-sm:hidden' : ''} />
        </Link>
      </div>
    </section>
  );
}
