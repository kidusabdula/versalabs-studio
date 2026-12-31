import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ProjectCard } from '@/content/projects';
import type { ExampleLink, Service, Step } from '@/content/services';
import { tintClass } from '@/content/showcase';
import { Read, Reveal } from '@/components/ui/motion';
import ProjectTile, { ProjectBar } from '@/components/case-study/ProjectTile';
import Deck from '@/components/sections/Deck';
import ButtonLink from '@/components/ui/Button';
import Name from '@/components/ui/Name';
import ServiceIcon from '@/components/ui/ServiceIcon';
import { CONTAINER, LEAD, PILL, PILL_IDLE, SECTION, TEXT_LINK } from '@/components/ui/styles';

// The home page below the first view: who we are in one sentence, the products, the client work, what we
// build to order, how we work. Rendered on the server; the movement is CSS (src/app/globals.css).

// A section's heading, with its introduction and a link beside it on a desktop.
export function SectionHeader({
  id,
  title,
  intro,
  more,
}: {
  id: string;
  title: string;
  intro?: string;
  more?: { href: string; label: string };
}) {
  return (
    <Reveal className="mb-[clamp(2.2rem,4.5vw,4.5rem)] flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
      <h2 id={id} className="t2 max-w-[15ch]">
        {title}
      </h2>
      {(intro || more) && (
        <div className="flex flex-col items-start gap-5 lg:max-w-[30rem] lg:pb-2">
          {intro && <p className={LEAD}>{intro}</p>}
          {more && (
            <Link href={more.href} className={TEXT_LINK}>
              {more.label}
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover/link:translate-x-1.5" strokeWidth={2.6} aria-hidden="true" />
            </Link>
          )}
        </div>
      )}
    </Reveal>
  );
}

// Who we are, filling in as it is read, over three blocks of colour with numbers that are counted from the content.
export function Statement({ products, clientProjects }: { products: number; clientProjects: number }) {
  const blocks = [
    { value: products, label: 'products of our own', href: '/products', tint: 'citron' },
    { value: clientProjects, label: 'client projects', href: '/work', tint: 'cobalt' },
    { value: 2023, label: 'founded in Addis Ababa', href: '/about', tint: 'lilac' },
  ];
  return (
    <section aria-label="About the studio" className={SECTION}>
      <div className={CONTAINER}>
        <Read className="t2 max-w-[22ch] !leading-[1.04]">
          We are a small studio in Addis Ababa. We make software of our own, and we build it for companies here and abroad.
        </Read>
        <ul className="mt-[clamp(3rem,6vw,6rem)] grid gap-3 sm:gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.75fr)]">
          {blocks.map((block) => (
            <li key={block.label} className="grow">
              <Link href={block.href} className={`group ${tintClass(block.tint)} flex h-full items-end justify-between gap-4 overflow-clip rounded-[var(--big)] bg-background px-7 pt-8 pb-7 text-foreground lg:min-h-[clamp(15rem,24vw,24rem)] lg:px-9 lg:pb-9`}>
                <span>
                  <span className="block text-[clamp(5.2rem,11.4vw,13rem)] font-black leading-[0.8] tracking-[-0.06em] [font-stretch:112%]">{block.value}</span>{' '}
                  <span className="t4 mt-6 block">{block.label}</span>
                </span>
                <span className="round" aria-hidden="true">
                  <ArrowRight className="h-5 w-5" strokeWidth={2.6} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ProductsSection({ products }: { products: ProjectCard[] }) {
  return (
    <section aria-labelledby="our-products" className="pb-[clamp(4.5rem,9vw,9rem)]">
      <div className={CONTAINER}>
        <SectionHeader
          id="our-products"
          title="Software We Make and Keep Improving"
          intro="Each product says plainly where it stands: in production, or coming soon. We set each one up for the business that uses it."
          more={{ href: '/products', label: 'Compare the Products' }}
        />
      </div>
      <Deck products={products} />
    </section>
  );
}

// Wide and narrow tiles that swap sides, two to a row.
const ZIGZAG = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];

// The proof: the main client stories as large tiles, then the rest of the work as a stack of bars.
export function WorkSection({ featured, more }: { featured: ProjectCard[]; more: ProjectCard[] }) {
  return (
    <section aria-labelledby="client-work" className="pb-[clamp(4.5rem,9vw,9rem)]">
      <div className={CONTAINER}>
        <SectionHeader
          id="client-work"
          title="Built for Real Businesses"
          intro="What our clients needed and what we delivered, from an exam centre in Megenagna to an event company in Indianapolis."
          more={{ href: '/work', label: 'See All Client Work' }}
        />
        <ul className="grid gap-3 sm:gap-5 md:grid-cols-2 lg:grid-cols-12">
          {featured.map((card, i) => (
            <li key={card.slug} className={`grow ${ZIGZAG[i % ZIGZAG.length]}`}>
              <ProjectTile project={card} />
            </li>
          ))}
        </ul>
        {more.length > 0 && (
          <ul className="mt-3 sm:mt-5">
            {more.map((card, i) => (
              <li key={card.slug} className={`relative ${i > 0 ? '-mt-[var(--big)]' : ''}`}>
                <ProjectBar project={card} last={i === more.length - 1} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

// What we build to order: one sheet per service. On a desktop each one stops under the header and the next slides over
// it, leaving a strip of the last one's colour showing.
export function ServicesSection({ services }: { services: (Service & { exampleLinks: ExampleLink[] })[] }) {
  return (
    <section aria-labelledby="services" className="pb-[clamp(3rem,6vw,6rem)]">
      <div className={CONTAINER}>
        <SectionHeader
          id="services"
          title="Custom Software, Built Around You"
          intro="When a ready-made product doesn't fit, we build the software your business needs, and stay on to support it."
          more={{ href: '/services', label: 'See Our Services' }}
        />
      </div>
      <ul>
        {services.map((service, i) => (
          <li
            key={service.id}
            style={{ '--stick': `calc(var(--header) + ${i * 1.1}rem)` } as React.CSSProperties}
            className={`${tintClass(service.tint)} relative rounded-t-[var(--big)] bg-background text-foreground lg:sticky lg:top-[var(--stick)] ${i > 0 ? '-mt-[var(--big)]' : ''} ${i === services.length - 1 ? 'rounded-b-[var(--big)]' : ''}`}
          >
            <div className={`${CONTAINER} grid gap-8 pt-[clamp(3rem,5vw,5rem)] pb-[calc(var(--big)+clamp(2.5rem,5vw,5rem))] lg:min-h-[34rem] lg:grid-cols-12 lg:gap-10`}>
              <div className="flex flex-col lg:col-span-7">
                <h3 className="t2 max-w-[13ch]">{service.title}</h3>
                <p className="t4 mt-6 max-w-[34ch] text-fg-2">{service.promise}</p>
                <div className="mt-9 lg:mt-auto lg:pt-10">
                  <ButtonLink href={service.page ?? `/services#${service.id}`}>About {service.short}</ButtonLink>
                </div>
              </div>
              <div className="flex flex-col justify-between gap-10 lg:col-span-5">
                <span className="hidden lg:block lg:self-end">
                  <ServiceIcon id={service.id} className="h-[clamp(7rem,12vw,13rem)] w-auto" />
                </span>
                {service.exampleLinks.length > 0 && (
                  <div>
                    <p className="font-bold text-fg-2">See it in</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {service.exampleLinks.slice(0, 4).map((example) => (
                        <li key={example.slug}>
                          <Link href={example.href} className={`${PILL} ${PILL_IDLE}`}>
                            <span>
                              <Name>{example.name}</Name>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Four steps going down a line that draws itself.
export function HowWeWork({ steps }: { steps: Step[] }) {
  return (
    <section aria-labelledby="how-we-work" className={`${SECTION} overflow-clip`}>
      <div className={CONTAINER}>
        <SectionHeader id="how-we-work" title="From First Call to Launch" />
        <div className="relative">
          <svg viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-[19rem] w-full overflow-visible lg:block">
            <path className="draw" pathLength={1} d="M0 2 H100 V32 H200 V62 H300 V92 H440" fill="none" stroke="var(--btn)" strokeWidth={5} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          </svg>
          <svg viewBox="0 0 4 100" preserveAspectRatio="none" aria-hidden="true" className="absolute top-2 bottom-0 left-0 h-[calc(100%-1rem)] w-1 lg:hidden">
            <path className="draw" pathLength={1} d="M2 0 V100" fill="none" stroke="var(--btn)" strokeWidth={5} vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="grid gap-12 pl-7 lg:grid-cols-4 lg:gap-0 lg:pl-0">
            {steps.map((step, i) => (
              <li key={step.step} style={{ '--step': `${i * 5.7}rem` } as React.CSSProperties} className="lg:pt-[calc(var(--step)+2.4rem)] lg:pr-8 lg:pl-1">
                <h3 className="t3">{step.title}</h3>
                <p className="mt-4 max-w-[36ch] text-[1.12rem] leading-[1.5] text-fg-2 text-pretty">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
