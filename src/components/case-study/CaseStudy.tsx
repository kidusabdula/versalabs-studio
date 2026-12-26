import Link from 'next/link';
import { ArrowRight, ChevronRight, ExternalLink } from 'lucide-react';
import type { Feature, GalleryImage, Project } from '@/content/schema';
import { productSite, projectPath, showcase, type ProjectCard } from '@/content/projects';
import { AVAILABILITY, IN_DEVELOPMENT, KIND_LABEL, callToAction, type CallToAction } from '@/content/labels';
import { tintClass } from '@/content/showcase';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { galleryRest, isPortrait } from '@/lib/shots';
import { Reveal } from '@/components/ui/motion';
import ProductShot, { Disc } from '@/components/ui/ProductShot';
import { StatusBadge } from '@/components/ui/Badge';
import Name from '@/components/ui/Name';
import { SectionHeader } from '@/components/sections/HomeSections';
import { ClosingPanel } from '@/components/sections/CallToAction';
import {
  BADGE,
  BODY,
  BUTTON_PRIMARY,
  BUTTON_SECONDARY,
  CARD,
  CHIP,
  CONTAINER,
  DISPLAY,
  H1,
  H2,
  H3,
  LABEL,
  LEAD,
  PANEL,
  PANEL_PAD,
  SECTION,
  SUBTITLE,
} from '@/components/ui/styles';
import JsonLd from './JsonLd';
import ProjectTile from './ProjectTile';
import MediaCredit from './MediaCredit';
import { ScreenGallery } from './Galleries';
import LoopShowcase from './LoopShowcase';

// The page for /products/<slug> and /work/<slug>. It renders on the server; the first view (the title, the promise and
// the lead picture) has no entrance animation, so it paints at once. Only the recordings and the gallery need JavaScript.
//
// Both kinds open on a panel in the project's own colour (src/content/showcase.ts) with its real screens on it, then a
// card of facts. A product goes on to who it's for, what it does, how it looks and one call to action. A client story
// goes on to what they needed and what we delivered. Both end on the same colour they opened with.
// Neither says how anything is built (docs/05-CONTENT-TONE-GUIDE.md).

function CtaButton({ cta, className = BUTTON_PRIMARY }: { cta: CallToAction; className?: string }) {
  if (cta.external) {
    return (
      <a href={cta.href} target="_blank" rel="noopener noreferrer" className={className}>
        {cta.label}
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={cta.href} className={className}>
      {cta.label}
      <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
    </Link>
  );
}

function OutLink({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={BUTTON_SECONDARY}>
      {label}
      <ExternalLink className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function Breadcrumb({ section, title }: { section: Project['section']; title: string }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-[15px] text-fg-3">
        <li>
          <Link href={`/${section}`} className="inline-flex min-h-6 items-center underline decoration-transparent underline-offset-4 transition-colors hover:text-foreground hover:decoration-current">
            {section === 'products' ? 'Products' : 'Client Work'}
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="h-4 w-4 text-fg-4" />
        </li>
        <li aria-current="page" className="text-fg-2">
          {title}
        </li>
      </ol>
    </nav>
  );
}

// What a buyer checks first, on one card: in a row on a desktop, two to a row on a phone, with a longer answer across both.
function Facts({ rows }: { rows: { term: string; value: React.ReactNode; wide?: boolean }[] }) {
  return (
    <dl className={`${CARD} grid grid-cols-2 gap-x-6 gap-y-7 p-6 sm:gap-x-10 sm:p-8 md:flex md:flex-wrap lg:rounded-[32px] lg:px-12 lg:py-10`}>
      {rows.map(({ term, value, wide }) => (
        <div key={term} className={wide ? 'col-span-2 md:min-w-[280px] md:flex-[2]' : 'md:min-w-[140px] md:flex-1'}>
          <dt className={LABEL}>{term}</dt>
          <dd className="mt-2 text-[17px] leading-[1.5] text-foreground">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

// The pictures at the foot of the opening panel. A desktop screen is shown whole, standing on the panel's bottom edge,
// with the same product on a phone in front of it (that one is cropped, so it carries no description here and appears
// again in the gallery). A project shown only on phones stands them in a row on the same edge.
function LeadShots({ shot, phones }: { shot?: GalleryImage; phones: GalleryImage[] }) {
  if (shot) {
    const phone = phones[0];
    return (
      <div className="relative mt-12 md:mt-16">
        <ProductShot
          image={shot}
          sizes="(max-width: 1368px) 90vw, 1192px"
          priority
          className={`rounded-b-none sm:rounded-b-none ${phone ? 'lg:w-[90%]' : ''}`}
        />
        {phone && (
          <div className="absolute right-[3%] -bottom-[7%] w-[23%] lg:right-0 lg:w-[20%]">
            <ProductShot image={phone} alt="" eager />
          </div>
        )}
      </div>
    );
  }
  return (
    <div className="mt-12 grid grid-cols-2 items-end gap-4 sm:grid-cols-3 sm:gap-8 md:mt-16 lg:gap-14">
      {phones.map((phone, i) => (
        <div key={phone.src} className={`${i === 2 ? 'max-sm:hidden' : ''} ${i === 1 ? '' : '-mb-[14%]'}`}>
          <ProductShot image={phone} sizes="(max-width: 640px) 45vw, 340px" eager className="mx-auto max-w-[340px]" />
        </div>
      ))}
    </div>
  );
}

// Each feature that has a screenshot gets a row: the screenshot on the project's colour, the feature beside it,
// alternating. The rest follow as cards. A product carries one status; features carry no stage of their own (Kidus,
// 2026-11-02).
function Features({ project, tint }: { project: Project; tint: string }) {
  const image = (feature: Feature) => project.gallery.find((entry) => entry.src === feature.image);
  const rows = project.features.flatMap((feature) => {
    const shot = image(feature);
    return shot ? [{ feature, shot }] : [];
  });
  const others = project.features.filter((feature) => !image(feature));

  return (
    <>
      {rows.length > 0 && (
        <ul className="flex flex-col gap-16 md:gap-24">
          {rows.map(({ feature, shot }, i) => (
            <li key={feature.title} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
              <figure className={`lg:col-span-7 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className={`${tint} relative overflow-hidden rounded-[24px] bg-background p-5 sm:p-10 lg:rounded-[32px]`}>
                  <Disc className="-right-[20%] -bottom-[60%] w-[80%]" />
                  <ProductShot
                    image={shot}
                    sizes="(max-width: 1024px) 85vw, 660px"
                    className={isPortrait(shot) ? 'mx-auto max-w-[280px]' : ''}
                  />
                </div>
                <figcaption className="mt-4 px-3 text-[15px] leading-[1.5] text-fg-3">
                  {shot.alt}
                  {shot.credit && <MediaCredit credit={shot.credit} className="mt-1 block" />}
                </figcaption>
              </figure>
              <div className={`px-3 lg:col-span-5 lg:px-0 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <h3 className="font-display text-[30px] font-semibold leading-[1.08] tracking-[-0.035em] text-foreground text-balance md:text-[40px]">
                  {feature.title}
                </h3>
                <p className={`${LEAD} mt-5`}>{feature.description}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
      {others.length > 0 && <FeatureCards features={others} className={rows.length > 0 ? 'mt-16 md:mt-24' : ''} />}
    </>
  );
}

// Features with no picture of their own: white cards, three to a row, or two or four when that fills the last row.
function FeatureCards({ features, className = '' }: { features: Feature[]; className?: string }) {
  const n = features.length;
  const columns = n % 3 === 0 ? 'lg:grid-cols-3' : n === 4 ? 'lg:grid-cols-4' : n % 2 === 0 ? '' : 'lg:grid-cols-3';
  return (
    <ul className={`grid gap-3 sm:grid-cols-2 sm:gap-5 ${columns} ${className}`}>
      {features.map((feature) => (
        <li key={feature.title} className={`${CARD} p-6 md:p-8`}>
          <h3 className={H3}>{feature.title}</h3>
          <p className={`${BODY} mt-3`}>{feature.description}</p>
        </li>
      ))}
    </ul>
  );
}

// The recordings, then the screens not shown above. Not wrapped in Reveal: the gallery opens a full-screen viewer.
function Visuals({ project, screens }: { project: Project; screens: GalleryImage[] }) {
  if (project.loops.length === 0 && screens.length === 0) return null;

  return (
    <section aria-labelledby="see-it" className={SECTION}>
      <div className={CONTAINER}>
        <SectionHeader id="see-it" eyebrow="See It" title={project.section === 'products' ? 'See It Work' : 'What It Looks Like'} />
        <div className="flex flex-col gap-14 md:gap-20">
          {project.loops.length > 0 && <LoopShowcase loops={project.loops} />}
          {screens.length > 0 && <ScreenGallery images={screens} title={project.title} />}
        </div>
      </div>
    </section>
  );
}

function Outcomes({ project }: { project: Project }) {
  if (project.metrics.length === 0) return null;
  return (
    <section aria-labelledby="outcomes" className={SECTION}>
      <Reveal className={CONTAINER}>
        <SectionHeader id="outcomes" eyebrow="Outcomes" title="What Changed" />
        <dl className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {project.metrics.map((metric) => (
            <div key={metric.label} className={`${CARD} flex flex-col-reverse justify-end p-6 md:p-8`}>
              <dt className="text-[16px] text-fg-3">{metric.label}</dt>
              <dd className="mb-2 font-display text-[52px] font-semibold leading-none tracking-[-0.04em] text-foreground">{metric.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

function Related({ related, isProduct }: { related: ProjectCard[]; isProduct: boolean }) {
  if (related.length === 0) return null;
  return (
    <section aria-labelledby="related" className={SECTION}>
      <Reveal className={CONTAINER}>
        <SectionHeader
          id="related"
          eyebrow="Related"
          title={isProduct ? 'More Products' : 'More Client Work'}
          more={isProduct ? { href: '/products', label: 'All Products' } : { href: '/work', label: 'All Client Work' }}
        />
        <ul className="grid gap-3 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {related.map((card, i) => (
            <li key={card.slug} className={i === 2 ? 'md:max-lg:col-span-2' : ''}>
              <ProjectTile project={card} />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export default function CaseStudy({ project, related }: { project: Project; related: ProjectCard[] }) {
  const isProduct = project.section === 'products';
  const isClient = project.kind === 'client';
  const path = projectPath(project);
  const cta = callToAction(project);
  const site = isProduct ? productSite(project.slug) : undefined;
  const cover = project.cover ? project.gallery.find((image) => image.src === project.cover) : undefined;
  const { tint: colour, shot, phones } = showcase(project);
  const tint = tintClass(colour);
  const screens = galleryRest(project, { shot, phones });
  const availability = project.availability ?? AVAILABILITY[project.status];
  const unreleased = IN_DEVELOPMENT.includes(project.status);
  // One phone and nothing else stands beside the words; anything more goes under them.
  const besideWords = !shot && phones.length === 1 ? phones[0] : undefined;

  // Client work links to the client's live site; a demo link on a product is the call to action itself, so it isn't
  // repeated here.
  const liveLink =
    !isProduct && project.links.live
      ? { label: project.kind === 'internal' ? 'Open the Demo' : 'Visit the Live Site', href: project.links.live }
      : undefined;

  const facts = isProduct
    ? [
        { term: 'Availability', value: availability, wide: true },
        ...(project.scope
          ? [
              {
                term: 'Covers',
                wide: true,
                value: (
                  <ul className="flex flex-wrap gap-2 pt-0.5">
                    {project.scope.map((word) => (
                      <li key={word} className={CHIP}>
                        {word}
                      </li>
                    ))}
                  </ul>
                ),
              },
            ]
          : []),
        { term: 'Category', value: project.category },
      ]
    : [
        ...(project.client ? [{ term: 'Client', value: project.client }] : []),
        { term: 'Industry', value: <Name>{project.industry.join(', ')}</Name> },
        { term: 'Type', value: KIND_LABEL[project.kind] },
        { term: 'Year', value: project.year },
      ];

  const buttons = (
    <div className="mt-8 flex flex-wrap items-center gap-3">
      <CtaButton cta={cta} />
      {liveLink && <OutLink href={liveLink.href} label={liveLink.label} />}
      {site && <OutLink href={site} label="Product Site" />}
    </div>
  );

  const title = (
    <>
      {/* The status stays at the top, so nothing in development reads as shipped. */}
      {isProduct ? <StatusBadge status={project.status} /> : <span className={BADGE}>{project.industry.join(', ')}</span>}
      <h1 className={`${project.title.length > 18 ? H1 : DISPLAY} mt-5`}>
        <Name>{project.title}</Name>
      </h1>
      <p className={`${SUBTITLE} mt-5 max-w-[30ch]`}>{project.subtitle}</p>
    </>
  );

  return (
    <article>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          headline: project.subtitle,
          description: project.summary,
          url: `${SITE_URL}${path}`,
          dateCreated: project.year,
          genre: project.category,
          keywords: project.tags.join(', '),
          about: project.industry,
          ...(cover ? { image: `${SITE_URL}${cover.src}` } : {}),
          creator: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
        }}
      />

      <header className={`${CONTAINER} pt-3`}>
        <div className={`${PANEL} ${tint}`}>
          <Disc className="-right-[16%] -bottom-[30%] w-[74%] min-w-[420px]" />
          <div className={`relative ${PANEL_PAD} pt-8 md:pt-12`}>
            <Breadcrumb section={project.section} title={project.title} />
            {besideWords ? (
              <div className="mt-10 grid gap-12 pb-12 md:mt-14 md:pb-16 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  {title}
                  <p className={`${LEAD} mt-6`}>{project.description}</p>
                  {buttons}
                </div>
                <div className="lg:col-span-5">
                  <ProductShot image={besideWords} sizes="340px" eager className="mx-auto max-w-[260px] lg:max-w-[340px]" />
                </div>
              </div>
            ) : (
              <>
                <div className={`mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:items-end lg:gap-14 ${shot || phones.length > 0 ? '' : 'pb-14 md:pb-24'}`}>
                  <div className="lg:col-span-7">{title}</div>
                  <div className="lg:col-span-5">
                    <p className={LEAD}>{project.description}</p>
                    {buttons}
                  </div>
                </div>
                {(shot || phones.length > 0) && <LeadShots shot={shot} phones={phones} />}
              </>
            )}
          </div>
        </div>
        <div className="mt-3 sm:mt-5">
          <Facts rows={facts} />
        </div>
      </header>

      {isProduct ? (
        <>
          <section aria-labelledby="audience" className={SECTION}>
            <Reveal className={`${CONTAINER} grid gap-8 lg:grid-cols-12 lg:gap-14`}>
              <h2 id="audience" className={`${H2} px-3 lg:col-span-5 lg:px-0`}>
                Who It&apos;s For
              </h2>
              <div className="flex flex-col gap-6 px-3 lg:col-span-7 lg:px-0">
                <p className="max-w-[44ch] font-display text-[24px] leading-[1.32] tracking-[-0.02em] text-foreground text-pretty md:text-[30px]">
                  {project.audience}
                </p>
                <p className={LEAD}>{project.need}</p>
              </div>
            </Reveal>
          </section>

          <section aria-labelledby="features" className={SECTION}>
            <div className={CONTAINER}>
              <SectionHeader
                id="features"
                eyebrow={unreleased ? 'What It Will Do' : 'What You Can Do'}
                title={unreleased ? `What ${project.title} Will Do for You` : `What ${project.title} Does for You`}
              />
              <Features project={project} tint={tint} />
            </div>
          </section>

          <Visuals project={project} screens={screens} />
          <Outcomes project={project} />

          <ClosingPanel
            id="cta"
            tint={tint}
            badge={<StatusBadge status={project.status} />}
            title={cta.label === 'Get Notified' ? `Hear When ${project.title} Launches` : `See ${project.title} for Yourself`}
            text={availability}
            screens={{ shot, phones }}
          >
            <CtaButton cta={cta} />
            {site && <OutLink href={site} label="Product Site" />}
          </ClosingPanel>
        </>
      ) : (
        <>
          <section aria-label="The story" className={SECTION}>
            <Reveal className={CONTAINER}>
              <div className="grid gap-3 sm:gap-5 lg:grid-cols-2">
                <div className={`${CARD} p-6 py-10 sm:p-10 lg:rounded-[32px] lg:p-14`}>
                  <h2 id="need" className={H2}>
                    {isClient ? 'What They Needed' : 'Why It Exists'}
                  </h2>
                  <p className={`${LEAD} mt-6`}>{project.need}</p>
                </div>
                <div className={`${tint} rounded-[24px] bg-background p-6 py-10 text-foreground sm:p-10 lg:rounded-[32px] lg:p-14`}>
                  <h2 id="delivered" className={H2}>
                    {unreleased ? "What We're Building" : isClient ? 'What We Delivered' : 'What We Made'}
                  </h2>
                  <p className={`${LEAD} mt-6`}>{project.delivered}</p>
                </div>
              </div>
              {project.features.length > 0 && <FeatureCards features={project.features} className="mt-3 sm:mt-5" />}
            </Reveal>
          </section>

          <Visuals project={project} screens={screens} />
          <Outcomes project={project} />

          <ClosingPanel
            id="cta"
            tint={tint}
            title="Need Something Like This?"
            text="Tell us about your business and what you want to change. We'll reply with how we would approach it."
            screens={{ shot, phones }}
          >
            <CtaButton cta={cta} />
            <Link href="/work" className={BUTTON_SECONDARY}>
              More Client Work
            </Link>
          </ClosingPanel>
        </>
      )}

      <Related related={related} isProduct={isProduct} />
    </article>
  );
}
