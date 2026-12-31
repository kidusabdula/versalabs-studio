import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { Feature, GalleryImage, Project } from '@/content/schema';
import { productSite, projectPath, showcase, type ProjectCard } from '@/content/projects';
import { AVAILABILITY, IN_DEVELOPMENT, KIND_LABEL, callToAction, type CallToAction } from '@/content/labels';
import { tintClass, type Tint } from '@/content/showcase';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { galleryRest, isPortrait } from '@/lib/shots';
import { Reveal } from '@/components/ui/motion';
import ButtonLink from '@/components/ui/Button';
import ChatButtons from '@/components/ui/ChatButtons';
import ProductShot from '@/components/ui/ProductShot';
import { StatusBadge } from '@/components/ui/Badge';
import Name from '@/components/ui/Name';
import { SectionHeader } from '@/components/sections/HomeSections';
import { ClosingPanel } from '@/components/sections/CallToAction';
import { BADGE, BODY, CHIP, CONTAINER, LABEL, LEAD, SECTION } from '@/components/ui/styles';
import JsonLd from './JsonLd';
import ProjectTile from './ProjectTile';
import MediaCredit from './MediaCredit';
import { ScreenGallery } from './Galleries';
import LoopShowcase from './LoopShowcase';

// The page for /products/<slug> and /work/<slug>. It renders on the server; the title and the promise are never hidden,
// so they paint at once. Only the recordings and the gallery need JavaScript.
//
// The whole page wears the project's own colours, the same ones as its card (src/app/palettes.css): it opens and closes
// on `tint-<slug>`, and everything between stands on `tint-<slug>-alt`, buttons, cards and captions included. Only the
// related projects at the end are back on the site's ground, each in its own colour.
//
// A product goes on to who it's for, what it does, how it looks and one call to action. A client story goes on to what
// they needed and what we delivered. Neither says how anything is built (docs/05-CONTENT-TONE-GUIDE.md).

const Cta = ({ cta }: { cta: CallToAction }) => (
  <ButtonLink href={cta.href} external={cta.external}>
    {cta.label}
  </ButtonLink>
);

function Breadcrumb({ section, title }: { section: Project['section']; title: string }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-[1rem] font-semibold text-fg-2">
        <li>
          <Link href={`/${section}`} className="inline-flex min-h-7 items-center underline decoration-line-2 decoration-2 underline-offset-[5px] transition-colors hover:text-foreground hover:decoration-current">
            {section === 'products' ? 'Products' : 'Client Work'}
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="h-4 w-4" strokeWidth={2.6} />
        </li>
        <li aria-current="page">{title}</li>
      </ol>
    </nav>
  );
}

// What a buyer checks first: a row of answers over a heavy line, two to a row on a phone.
function Facts({ rows }: { rows: { term: string; value: React.ReactNode; wide?: boolean }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-b-2 border-line pb-10 md:flex md:gap-x-14 lg:pb-14">
      {rows.map(({ term, value, wide }) => (
        <div key={term} className={wide ? 'col-span-2 md:flex-[2]' : 'md:flex-1'}>
          <dt className={LABEL}>{term}</dt>
          <dd className="mt-2 text-[1.2rem] font-bold leading-[1.3] tracking-[-0.015em] text-foreground">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

// The pictures at the foot of the opening sheet. A desktop screen flies in and stands on the sheet's lower edge, with
// the same product on a phone in front of it (that one is cropped, so it carries no description here and appears again
// in the gallery). A project shown only on phones stands them in a row on the same edge.
function LeadShots({ shot, phones }: { shot?: GalleryImage; phones: GalleryImage[] }) {
  if (shot) {
    const phone = phones[0];
    return (
      <div className="relative mt-12 md:mt-16">
        <div className="land" style={{ '--d': '0.05s' } as React.CSSProperties}>
          <ProductShot image={shot} sizes="(max-width: 1368px) 90vw, 1400px" priority className={`!rounded-b-none ${phone ? 'lg:w-[90%]' : ''}`} />
        </div>
        {phone && (
          <div className="drift absolute right-0 -bottom-[7%] w-[25%] lg:w-[21%]" style={{ '--drift': '-7rem' } as React.CSSProperties}>
            <div className="land" style={{ '--d': '0.28s' } as React.CSSProperties}>
              <ProductShot image={phone} alt="" eager />
            </div>
          </div>
        )}
      </div>
    );
  }
  return (
    <div className="mt-12 grid grid-cols-2 items-end gap-4 sm:grid-cols-3 sm:gap-8 md:mt-16 lg:gap-14">
      {phones.map((phone, i) => (
        <div key={phone.src} className={`${i === 2 ? 'max-sm:hidden' : ''} ${i === 1 ? '' : '-mb-[14%]'}`}>
          <div className="land" style={{ '--d': `${0.05 + i * 0.12}s` } as React.CSSProperties}>
            <ProductShot image={phone} sizes="(max-width: 640px) 45vw, 380px" eager className="mx-auto max-w-[24rem]" />
          </div>
        </div>
      ))}
    </div>
  );
}

// Each feature that has a screenshot gets a row: the screenshot on the project's main colour, the feature beside it,
// alternating. The rest follow as cards. A product carries one status; features carry no stage of their own (Kidus,
// 2026-11-02).
function Features({ project, tint }: { project: Project; tint: Tint }) {
  const image = (feature: Feature) => project.gallery.find((entry) => entry.src === feature.image);
  const rows = project.features.flatMap((feature) => {
    const shot = image(feature);
    return shot ? [{ feature, shot }] : [];
  });
  const others = project.features.filter((feature) => !image(feature));

  return (
    <>
      {rows.length > 0 && (
        <ul className="flex flex-col gap-[clamp(4rem,8vw,8rem)]">
          {rows.map(({ feature, shot }, i) => (
            <li key={feature.title} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-[clamp(3rem,5vw,6rem)]">
              <figure className={`lg:col-span-7 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className={`grow ${tintClass(tint)} overflow-clip rounded-[var(--big)] bg-background p-5 sm:p-10 lg:p-12`}>
                  <ProductShot image={shot} sizes="(max-width: 1024px) 85vw, 760px" className={isPortrait(shot) ? 'mx-auto max-w-[18rem]' : ''} />
                </div>
                <figcaption className="mt-4 text-[1rem] leading-[1.5] text-fg-3">
                  {shot.alt}
                  {shot.credit && <MediaCredit credit={shot.credit} className="mt-1 block" />}
                </figcaption>
              </figure>
              <Reveal className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <h3 className="t3 !text-[clamp(1.9rem,3.4vw,3.3rem)] !leading-[1]">{feature.title}</h3>
                <p className={`${LEAD} mt-6`}>{feature.description}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      )}
      {others.length > 0 && <FeatureCards features={others} className={rows.length > 0 ? 'mt-[clamp(4rem,8vw,8rem)]' : ''} />}
    </>
  );
}

// Features with no picture of their own: cards, three to a row, or two or four when that fills the last row.
function FeatureCards({ features, className = '' }: { features: Feature[]; className?: string }) {
  const n = features.length;
  const columns = n % 3 === 0 ? 'lg:grid-cols-3' : n === 4 ? 'lg:grid-cols-4' : n % 2 === 0 ? '' : 'lg:grid-cols-3';
  return (
    <ul className={`grid gap-3 sm:grid-cols-2 sm:gap-5 ${columns} ${className}`}>
      {features.map((feature) => (
        <li key={feature.title} className="grow flex flex-col rounded-[var(--round)] bg-surface p-7 md:p-9 lg:min-h-[19rem]">
          <h3 className="t3 !text-[clamp(1.35rem,1.75vw,1.9rem)]">{feature.title}</h3>
          <p className={`${BODY} mt-4 !text-[1.12rem] lg:mt-auto lg:pt-10`}>{feature.description}</p>
        </li>
      ))}
    </ul>
  );
}

// The recordings, then the screens not shown above.
function Visuals({ project, screens }: { project: Project; screens: GalleryImage[] }) {
  if (project.loops.length === 0 && screens.length === 0) return null;

  return (
    <section aria-labelledby="see-it" className="pb-[clamp(4.5rem,9vw,9rem)]">
      <div className={CONTAINER}>
        <SectionHeader id="see-it" title={project.section === 'products' ? 'See It Work' : 'What It Looks Like'} />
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
    <section aria-labelledby="outcomes" className="pb-[clamp(4.5rem,9vw,9rem)]">
      <div className={CONTAINER}>
        <SectionHeader id="outcomes" title="What Changed" />
        <dl className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="grow flex flex-col-reverse justify-end rounded-[var(--round)] bg-surface p-7 md:p-9">
              <dt className="text-[1.0625rem] text-fg-3">{metric.label}</dt>
              <dd className="t2 mb-3">{metric.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Related({ related, isProduct }: { related: ProjectCard[]; isProduct: boolean }) {
  if (related.length === 0) return null;
  return (
    <section aria-labelledby="related" className={`${SECTION} !pb-[clamp(2rem,4vw,4rem)]`}>
      <div className={CONTAINER}>
        <SectionHeader
          id="related"
          title={isProduct ? 'More Products' : 'More Client Work'}
          more={isProduct ? { href: '/products', label: 'All Products' } : { href: '/work', label: 'All Client Work' }}
        />
        <ul className="grid gap-3 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {related.map((card, i) => (
            <li key={card.slug} className={`grow ${i === 2 ? 'md:max-lg:col-span-2' : ''}`}>
              <ProjectTile project={card} />
            </li>
          ))}
        </ul>
      </div>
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
  const { tint, shot, phones } = showcase(project);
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
    <div className="mt-9 flex flex-wrap items-center gap-3">
      <Cta cta={cta} />
      {liveLink && (
        <ButtonLink href={liveLink.href} external ghost>
          {liveLink.label}
        </ButtonLink>
      )}
      {site && (
        <ButtonLink href={site} external ghost>
          Product Site
        </ButtonLink>
      )}
    </div>
  );

  const title = (
    <>
      {/* The status stays at the top, so nothing in development reads as shipped. */}
      {isProduct ? <StatusBadge status={project.status} /> : <span className={BADGE}>{project.industry.join(', ')}</span>}
      <h1 className={`${project.title.length > 13 ? 't2 lg:!text-[clamp(3.4rem,6.8vw,7.4rem)]' : 't1'} drop mt-5`}>
        <Name>{project.title}</Name>
      </h1>
      <p className="t4 mt-6 max-w-[30ch] !text-[clamp(1.3rem,1.9vw,1.8rem)] text-fg-2">{project.subtitle}</p>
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

      <header className={`sheet ${tintClass(tint)} z-[2]`}>
        <div className={`${CONTAINER} pt-8 md:pt-10`}>
          <Breadcrumb section={project.section} title={project.title} />
          {besideWords ? (
            <div className="mt-10 grid gap-12 pb-12 md:mt-14 md:pb-20 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                {title}
                <p className={`${LEAD} mt-6`}>{project.description}</p>
                {buttons}
              </div>
              <div className="land lg:col-span-5" style={{ '--d': '0.05s' } as React.CSSProperties}>
                <ProductShot image={besideWords} sizes="380px" eager className="mx-auto max-w-[17rem] lg:max-w-[24rem]" />
              </div>
            </div>
          ) : (
            <>
              <div className={`mt-10 md:mt-14 ${shot || phones.length > 0 ? '' : 'pb-14 md:pb-24'}`}>
                {title}
                <div className="mt-8 lg:mt-10 lg:flex lg:items-end lg:justify-between lg:gap-16">
                  <p className={LEAD}>{project.description}</p>
                  <div className="shrink-0">{buttons}</div>
                </div>
              </div>
              {(shot || phones.length > 0) && <LeadShots shot={shot} phones={phones} />}
            </>
          )}
        </div>
      </header>

      {/* Everything between the opening and the closing, on the project's second ground. It slides under both. */}
      <div className={`${tintClass(tint, true)} relative z-[1] -my-[var(--big)] bg-background py-[var(--big)] text-foreground`}>
        <div className={`${CONTAINER} pt-[clamp(3rem,5vw,5rem)]`}>
          <Facts rows={facts} />
        </div>

        {isProduct ? (
          <>
            <section aria-labelledby="audience" className={SECTION}>
              <Reveal className={CONTAINER}>
                <h2 id="audience" className={LABEL}>
                  Who It&apos;s For
                </h2>
                <p className="t2 mt-5 max-w-[24ch] !text-[clamp(1.9rem,4.2vw,4.4rem)] !leading-[1.03]">{project.audience}</p>
                <p className={`${LEAD} mt-9 lg:ml-auto`}>{project.need}</p>
              </Reveal>
            </section>

            <section aria-labelledby="features" className="pb-[clamp(4.5rem,9vw,9rem)]">
              <div className={CONTAINER}>
                <SectionHeader id="features" title={unreleased ? `What ${project.title} Will Do for You` : `What ${project.title} Does for You`} />
                <Features project={project} tint={tint} />
              </div>
            </section>
          </>
        ) : (
          <section aria-label="The story" className={SECTION}>
            <div className={CONTAINER}>
              <Reveal className="grid gap-6 lg:grid-cols-12 lg:gap-14">
                <h2 id="need" className="t2 lg:col-span-6">
                  {isClient ? 'What They Needed' : 'Why It Exists'}
                </h2>
                <p className="max-w-[44ch] text-[clamp(1.25rem,1.9vw,1.85rem)] font-medium leading-[1.34] tracking-[-0.015em] text-foreground text-pretty lg:col-span-6">{project.need}</p>
              </Reveal>
              <div className={`grow ${tintClass(tint)} mt-[clamp(3rem,6vw,6rem)] grid gap-6 rounded-[var(--big)] bg-background px-6 py-12 text-foreground sm:px-10 lg:grid-cols-12 lg:gap-14 lg:px-14 lg:py-20`}>
                <h2 id="delivered" className="t2 lg:col-span-6">
                  {unreleased ? "What We're Building" : isClient ? 'What We Delivered' : 'What We Made'}
                </h2>
                <p className="max-w-[44ch] text-[clamp(1.25rem,1.9vw,1.85rem)] font-medium leading-[1.34] tracking-[-0.015em] text-foreground text-pretty lg:col-span-6">{project.delivered}</p>
              </div>
              {project.features.length > 0 && <FeatureCards features={project.features} className="mt-3 sm:mt-5" />}
            </div>
          </section>
        )}

        <Visuals project={project} screens={screens} />
        <Outcomes project={project} />
      </div>

      <div className="relative z-[2]">
        {isProduct ? (
          <ClosingPanel
            id="cta"
            tint={tint}
            badge={<StatusBadge status={project.status} />}
            title={cta.label === 'Get Notified' ? `Hear When ${project.title} Launches` : `See ${project.title} for Yourself`}
            text={availability}
            screens={{ shot, phones }}
          >
            <Cta cta={cta} />
            <ChatButtons about={project.title} />
            {site && (
              <ButtonLink href={site} external ghost>
                Product Site
              </ButtonLink>
            )}
          </ClosingPanel>
        ) : (
          <ClosingPanel
            id="cta"
            tint={tint}
            title="Need Something Like This?"
            text="Tell us about your business and what you want to change. We'll reply with how we would approach it."
            screens={{ shot, phones }}
          >
            <ChatButtons about={`something like ${project.title}`} large />
            <Cta cta={cta} />
          </ClosingPanel>
        )}
      </div>

      <Related related={related} isProduct={isProduct} />
    </article>
  );
}
