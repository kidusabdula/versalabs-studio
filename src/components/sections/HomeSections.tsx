import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ProjectCard } from '@/content/projects';
import type { ListedWork } from '@/content/home';
import type { ExampleLink, Service, Step } from '@/content/services';
import { tintClass, type Tint } from '@/content/showcase';
import { Reveal } from '@/components/ui/motion';
import ProjectTile from '@/components/case-study/ProjectTile';
import Name from '@/components/ui/Name';
import ServiceIcon from '@/components/ui/ServiceIcon';
import { BODY, CARD, CONTAINER, EYEBROW, H2, H3, INLINE_LINK, LEAD, PANEL, PANEL_PAD, RAIL, RAIL_ITEM, SECTION, TEXT_LINK } from '@/components/ui/styles';

// The home page below the hero, in the order a buyer reads it: who we've built for, the products, the client work that
// proves we ship, what we build to order, how we work. Rendered on the server; each section settles into place as it
// scrolls in.

// A section's heading on the left and its introduction on the right, so the content below starts high on a desktop.
export function SectionHeader({
  id,
  eyebrow,
  title,
  intro,
  more,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  more?: { href: string; label: string };
}) {
  return (
    <div className="mb-10 grid gap-6 px-3 md:mb-14 md:grid-cols-2 md:items-end md:gap-12 lg:px-0">
      <div>
        <span className={EYEBROW}>{eyebrow}</span>
        <h2 id={id} className={`${H2} mt-3`}>
          {title}
        </h2>
      </div>
      {(intro || more) && (
        <div className="flex flex-col items-start gap-4 md:justify-self-end">
          {intro && <p className={LEAD}>{intro}</p>}
          {more && (
            <Link href={more.href} className={TEXT_LINK}>
              {more.label}
              <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover/link:translate-x-0.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

// The names we've built for, straight under the hero, each linking to its story. Names only: no client has given us a
// logo to use here.
export function ClientNames({ clients }: { clients: ExampleLink[] }) {
  return (
    <section aria-labelledby="clients" className={`${CONTAINER} pt-12 md:pt-16`}>
      <div className="px-3 lg:px-0">
        <h2 id="clients" className="text-[15px] font-medium text-fg-3">
          Businesses and organisations we&apos;ve built for
        </h2>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2 md:gap-x-10">
          {clients.map((client) => (
            <li key={client.slug}>
              <Link
                href={client.href}
                className="inline-flex min-h-9 items-center font-display text-[20px] font-semibold tracking-[-0.025em] text-fg-2 transition-colors hover:text-accent md:text-[24px]"
              >
                {client.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Tiles two to a row, a narrow one and a wide one, swapping sides: 5/7, 7/5, 5/7.
const ZIGZAG = ['lg:col-span-5', 'lg:col-span-7', 'lg:col-span-7', 'lg:col-span-5'];

export function ProductsSection({ products }: { products: ProjectCard[] }) {
  return (
    <section aria-labelledby="our-products" className={SECTION}>
      <Reveal className={CONTAINER}>
        <SectionHeader
          id="our-products"
          eyebrow="Our Products"
          title="Software We Make and Keep Improving"
          intro="Each product says plainly where it stands: in production, or coming soon. We set each one up for the business that uses it."
          more={{ href: '/products', label: 'Compare the Products' }}
        />
        <ul className={`${RAIL} grid gap-3 sm:gap-5 lg:grid-cols-12`}>
          {products.map((product, i) => (
            <li key={product.slug} className={`${RAIL_ITEM} ${ZIGZAG[i % ZIGZAG.length]}`}>
              <ProjectTile project={product} />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

// The proof: two client stories large, three beside each other, then the rest of the work as a list on one card.
export function WorkSection({ featured, more }: { featured: ProjectCard[]; more: ListedWork[] }) {
  return (
    <section aria-labelledby="client-work" className={SECTION}>
      <div className={CONTAINER}>
        <SectionHeader
          id="client-work"
          eyebrow="Client Work"
          title="Built for Real Businesses"
          intro="What our clients needed and what we delivered, from an exam centre in Megenagna to an event company in Indianapolis."
          more={{ href: '/work', label: 'See All Client Work' }}
        />
        <Reveal as="ul" className={`${RAIL} grid gap-3 sm:gap-5 md:grid-cols-2 lg:grid-cols-6`}>
          {featured.map((card, i) => (
            <li key={card.slug} className={`${RAIL_ITEM} ${i < 2 ? 'lg:col-span-3' : `lg:col-span-2 ${i === 4 ? 'md:col-span-2' : ''}`}`}>
              <ProjectTile project={card} />
            </li>
          ))}
        </Reveal>
        {more.length > 0 && (
          <Reveal className="mt-3 sm:mt-5">
            <ul className={`${CARD} overflow-hidden px-3 py-3 lg:rounded-[32px] lg:px-5 lg:py-5`}>
              {more.map((card) => (
                <li key={card.slug}>
                  <Link
                    href={card.href}
                    className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-5 rounded-[18px] px-3 py-4 transition-colors hover:bg-wash md:grid-cols-[auto_minmax(0,0.8fr)_minmax(0,1.4fr)_auto] md:px-4"
                  >
                    <span
                      aria-hidden="true"
                      className={`${tintClass(card.tint)} relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-[14px] bg-background font-display text-[24px] font-semibold text-foreground max-md:row-span-2 md:h-16 md:w-24`}
                    >
                      {card.thumb ? <Image src={card.thumb} alt="" fill sizes="96px" className="object-cover object-left-top" /> : card.title.charAt(0)}
                    </span>
                    <span className="font-display text-[20px] font-semibold tracking-[-0.025em] text-foreground md:text-[22px]">
                      <Name>{card.title}</Name>
                    </span>
                    <span className="text-[16px] text-fg-3 max-md:col-start-2 max-md:row-start-2">{card.subtitle}</span>
                    <ArrowUpRight
                      className="h-5 w-5 text-fg-4 transition-colors group-hover:text-accent max-md:col-start-3 max-md:row-span-2 max-md:row-start-1"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}

// What we build to order: one card per service, with the client work that shows it.
export function ServicesSection({ services }: { services: (Service & { exampleLinks: ExampleLink[] })[] }) {
  return (
    <section aria-labelledby="services" className={SECTION}>
      <Reveal className={CONTAINER}>
        <SectionHeader
          id="services"
          eyebrow="Services"
          title="Custom Software, Built Around You"
          intro="When a ready-made product doesn't fit, we build the software your business needs, and stay on to support it."
          more={{ href: '/services', label: 'See Our Services' }}
        />
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {services.map((service) => (
            <li key={service.id} className={`${CARD} flex flex-col p-6 md:p-7`}>
              <ServiceIcon service={service} />
              <h3 className={`${H3} mt-8`}>
                <Link href={`/services#${service.id}`} className="hover:text-accent">
                  {service.title}
                </Link>
              </h3>
              <p className={`${BODY} mt-3 flex-1`}>{service.promise}</p>
              {service.exampleLinks.length > 0 && (
                <p className="mt-6 text-[15px] leading-[1.6] text-fg-3">
                  See{' '}
                  {service.exampleLinks.slice(0, 3).map((example, j) => (
                    <span key={example.slug}>
                      {j > 0 && ', '}
                      <Link href={example.href} className={INLINE_LINK}>
                        <Name>{example.name}</Name>
                      </Link>
                    </span>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

const STEP_TINTS: Tint[] = ['sky', 'amber', 'lime', 'orange'];

// Four steps on one ink panel, each with its number on a flat circle.
export function HowWeWork({ steps }: { steps: Step[] }) {
  return (
    <section aria-labelledby="how-we-work" className={SECTION}>
      <Reveal className={CONTAINER}>
        <div className={`${PANEL} ink ${PANEL_PAD} py-14 md:py-20`}>
          <span className={EYEBROW}>How We Work</span>
          <h2 id="how-we-work" className={`${H2} mt-3`}>
            From First Call to Launch
          </h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, i) => (
              <li key={step.step}>
                <span
                  aria-hidden="true"
                  className={`${tintClass(STEP_TINTS[i % STEP_TINTS.length])} inline-flex h-14 w-14 items-center justify-center rounded-full bg-background font-display text-[24px] font-semibold text-foreground`}
                >
                  {step.step}
                </span>
                <h3 className="mt-6 font-display text-[26px] font-semibold leading-[1.1] tracking-[-0.03em] text-foreground">{step.title}</h3>
                <p className="mt-3 text-[17px] leading-[1.55] text-fg-2">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
