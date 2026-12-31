'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ProjectCard } from '@/content/projects';
import { tintClass } from '@/content/showcase';
import ButtonLink from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/Badge';
import ProductShot from '@/components/ui/ProductShot';
import { LEAD, PILL, PILL_IDLE, PILL_ON } from '@/components/ui/styles';

// The products as a deck of full-colour slides: swipe it, use the arrows, or pick a product by name. The slides are an
// ordinary scrolling list, so it works without script; the script only keeps the names and arrows in step.
export default function Deck({ products }: { products: ProjectCard[] }) {
  const track = useRef<HTMLUListElement>(null);
  const names = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = track.current!;
    const onScroll = () => {
      const middle = list.scrollLeft + list.clientWidth / 2;
      const slides = [...list.children] as HTMLElement[];
      const at = slides.findIndex((slide) => slide.offsetLeft + slide.offsetWidth > middle);
      setActive(at === -1 ? slides.length - 1 : at);
    };
    list.addEventListener('scroll', onScroll, { passive: true });
    return () => list.removeEventListener('scroll', onScroll);
  }, []);

  // Keep the current name in sight in its own row, without moving the page.
  useEffect(() => {
    const row = names.current!;
    const name = row.children[active] as HTMLElement;
    row.scrollTo({ left: name.offsetLeft - (row.clientWidth - name.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);

  const go = (to: number) => {
    const list = track.current!;
    const slide = list.children[to] as HTMLElement | undefined;
    if (!slide) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollTo({ left: slide.offsetLeft - (list.clientWidth - slide.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <div>
      <div className="flex items-center gap-4 px-[var(--gutter)]">
        <div ref={names} role="group" aria-label="Choose a product" className="relative -mx-[var(--gutter)] flex flex-1 gap-2 overflow-x-auto px-[var(--gutter)] py-1 [scrollbar-width:none] lg:mx-0 lg:px-0">
          {products.map((product, i) => (
            <button key={product.slug} type="button" aria-pressed={i === active} onClick={() => go(i)} className={`${PILL} shrink-0 ${i === active ? PILL_ON : PILL_IDLE}`}>
              {product.title}
            </button>
          ))}
        </div>
        <div className="hidden shrink-0 gap-2 lg:flex">
          <button type="button" className="round" aria-label="Previous product" disabled={active === 0} onClick={() => go(active - 1)}>
            <ArrowLeft className="h-5 w-5" strokeWidth={2.6} aria-hidden="true" />
          </button>
          <button type="button" className="round" aria-label="Next product" disabled={active === products.length - 1} onClick={() => go(active + 1)}>
            <ArrowRight className="h-5 w-5" strokeWidth={2.6} aria-hidden="true" />
          </button>
        </div>
      </div>

      <ul ref={track} className="relative mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto overflow-y-hidden px-[var(--gutter)] [scrollbar-width:none] sm:gap-5 lg:mt-8">
        {products.map((product) => {
          const { shot, phones } = product;
          const phone = phones[0];
          return (
            <li
              key={product.slug}
              className={`slide ${tintClass(product.tint)} relative flex w-full shrink-0 snap-center flex-col overflow-clip rounded-[var(--big)] bg-background text-foreground lg:min-h-[min(46rem,82svh)] lg:flex-row lg:items-center`}
            >
              <div className="relative z-10 px-6 pt-8 sm:px-10 lg:w-[44%] lg:shrink-0 lg:py-16 lg:pr-0 lg:pl-[clamp(3rem,5vw,6rem)]">
                <StatusBadge status={product.status} />
                <h3 className="t2 mt-5">{product.title}</h3>
                <p className="t4 mt-4 max-w-[26ch] text-fg-2">{product.subtitle}</p>
                <p className={`${LEAD} mt-4 !text-[1.1rem]`}>{product.summary}</p>
                <ButtonLink href={product.href} className="mt-8">
                  About {product.title}
                </ButtonLink>
              </div>
              <div aria-hidden="true" className="relative mt-8 h-[64vw] sm:h-[50vw] lg:mt-0 lg:h-auto lg:flex-1 lg:self-stretch">
                <div className="roll absolute inset-0">
                  {shot ? (
                    <>
                      <div className="absolute top-0 left-6 w-[118%] sm:left-10 lg:top-[16%] lg:left-[9%] lg:w-[125%]">
                        <ProductShot image={shot} alt="" />
                      </div>
                      {phone && (
                        <div className="absolute top-[14%] right-6 w-[31%] sm:right-10 sm:w-[26%] lg:top-[30%] lg:right-[8%] lg:w-[29%]">
                          <ProductShot image={phone} alt="" />
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="absolute top-0 left-1/2 w-[64%] -translate-x-1/2 sm:w-[46%] lg:top-[9%] lg:w-[60%]">
                      <ProductShot image={phone} alt="" />
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
