import ButtonLink from '@/components/ui/Button';
import ChatButtons from '@/components/ui/ChatButtons';
import { CONTAINER, LEAD } from '@/components/ui/styles';

// The home page's first view: what we do, in one very large line, and how to reach us. No screenshots here (Kidus,
// 2026-12-31): the products follow straight after. The heading is server text and never hidden, so it is the largest
// paint.
export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="sheet tint-cobalt z-[5]">
      <div className={`${CONTAINER} pt-[clamp(3.5rem,8vw,8rem)] pb-[clamp(3.5rem,7vw,7rem)]`}>
        <h1 id="hero-heading" className="t1 drop max-w-[14ch]">
          Software That Runs Your Business
        </h1>
        <div className="mt-8 flex flex-col gap-9 lg:mt-14 lg:flex-row lg:items-end lg:justify-between lg:gap-14">
          <p className={`${LEAD} lg:max-w-[40ch]`}>
            We make business software products, and build custom systems for companies in Ethiopia and abroad: ERP,
            online stores, websites and AI tools.
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <ButtonLink href="/products">Explore the Products</ButtonLink>
            <ChatButtons />
          </div>
        </div>
      </div>
    </section>
  );
}
