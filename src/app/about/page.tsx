import Image from 'next/image';
import CallToAction from '@/components/sections/CallToAction';
import { SectionHeader } from '@/components/sections/HomeSections';
import { Reveal } from '@/components/ui/motion';
import PageHero from '@/components/sections/PageHero';
import ButtonLink from '@/components/ui/Button';
import ChatButtons from '@/components/ui/ChatButtons';
import { LINKEDIN_KIDUS } from '@/lib/contact-links';
import { CONTAINER, LEAD, SECTION } from '@/components/ui/styles';
import { tintClass } from '@/content/showcase';
import { pageTiles } from '@/content/home';
import { VERSA_OPS, VERSA_RENT, VERSA_ESTATE } from '@/content/product-names';
import { VISIBLE_TEAM } from '@/content/team';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'About',
  description:
    'VersaLabs Studio is a software company in Addis Ababa. We make business software products and build custom systems for companies in Ethiopia and abroad.',
  path: '/about',
});

// About the company: what we do, how we work with clients, the people you'll work with, and where we've come from.
// Plain business language only (docs/05-CONTENT-TONE-GUIDE.md). Server-rendered with no entrance animation in the
// first view.

const OFFERS = [
  {
    title: 'Our Products',
    text: `Business software of our own. ${VERSA_ESTATE}, for real estate developers, is out now. Versa FX, for forex bureaus, is open as a live demo, and ${VERSA_OPS} and ${VERSA_RENT} are coming soon.`,
    href: '/products',
    link: 'See Our Products',
    tint: 'lilac',
  },
  {
    title: 'Custom Software',
    text: 'When a ready-made product doesn’t fit, we build what your business needs: a custom ERP, an online store, a website or an AI tool.',
    href: '/services',
    link: 'See Our Services',
    tint: 'mint',
  },
];

const PRINCIPLES = [
  {
    title: 'Your Business First',
    text: 'We start by learning how your business runs, then build around it, not around a template.',
  },
  {
    title: 'Progress You Can See',
    text: 'We show you working software in short steps, so you can give feedback early and often.',
  },
  {
    title: 'Only What You Need',
    text: 'Every feature earns its place. We keep the software simple, fast and easy to use.',
  },
  {
    title: 'A Partner After Launch',
    text: 'We work alongside your team and stay on after launch to support and improve what we built.',
  },
];

// Facts from the project files only (years and launches); nothing here claims a product has shipped that hasn't.
const MILESTONES = [
  { year: '2023', event: 'VersaLabs Studio founded in Addis Ababa' },
  { year: '2025', event: 'Pavilion360 website built for an event production company in Indianapolis' },
  { year: '2025', event: "OSKAZ online store launched, built on the company's business system" },
  { year: '2026', event: `${VERSA_ESTATE} launched for real estate developers` },
  { year: '2026', event: `Our own products, coming soon: ${VERSA_OPS}, ${VERSA_RENT} and VersaLabs ADE` },
];

// A team member with no portrait yet: their initials, large, on a flat colour.
function Initials({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('');
  return (
    <div className="tint-stone flex h-full w-full items-center justify-center bg-background" aria-hidden="true">
      <span className="text-[clamp(5rem,11vw,11rem)] font-black tracking-[-0.06em] [font-stretch:112%] text-foreground">{initials}</span>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="A Product Studio in Addis Ababa"
        text="VersaLabs Studio makes business software. We make products of our own and build custom systems for companies, organisations and events in Ethiopia and abroad, then help their teams put it to work."
        tiles={pageTiles('about')}
      />

      <section aria-label="What we do" className="mt-3 px-3 sm:mt-5 sm:px-5">
        <ul className="grid gap-3 sm:gap-5 md:grid-cols-2">
          {OFFERS.map((offer) => (
            <li key={offer.title} className={`grow ${tintClass(offer.tint)} flex flex-col items-start rounded-[var(--big)] bg-background px-7 py-12 text-foreground sm:px-10 lg:min-h-[34rem] lg:px-14 lg:py-14`}>
              <h2 className="t2">{offer.title}</h2>
              <p className={`${LEAD} mt-6 mb-12`}>{offer.text}</p>
              <div className="mt-auto">
                <ButtonLink href={offer.href}>{offer.link}</ButtonLink>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="how-we-work-with-you" className={SECTION}>
        <div className={CONTAINER}>
          <SectionHeader id="how-we-work-with-you" title="How We Work With You" />
          <ul className="border-t-2 border-line">
            {PRINCIPLES.map((principle) => (
              <li key={principle.title} className="border-b-2 border-line py-8 lg:py-11">
                <Reveal className="grid gap-4 lg:grid-cols-12 lg:items-baseline lg:gap-14">
                  <h3 className="t3 lg:col-span-7 lg:!text-[clamp(2.2rem,3.7vw,3.9rem)]">{principle.title}</h3>
                  <p className={`${LEAD} lg:col-span-5`}>{principle.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="team" className="pb-[clamp(4.5rem,9vw,9rem)]">
        <div className={CONTAINER}>
          <SectionHeader
            id="team"
            title="The People You'll Work With"
            intro="A small team, so you work directly with the people designing and building your software."
          />
          <ul className="grid gap-3 sm:grid-cols-3 sm:gap-5">
            {VISIBLE_TEAM.map((member, i) => (
              <li key={member.name} className={`grow ${tintClass(['cobalt', 'lilac', 'mint'][i % 3])} flex h-full flex-col overflow-clip rounded-[var(--big)] bg-background text-foreground`}>
                <div className="relative aspect-[4/5] w-full overflow-clip bg-surface-2">
                  {member.portrait ? (
                    <Image
                      src={member.portrait}
                      alt={member.name}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 640px) 90vw, 33vw"
                    />
                  ) : (
                    <Initials name={member.name} />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-7 sm:p-5 lg:p-9">
                  <h3 className="t3">{member.name}</h3>
                  <p className="mt-2 text-[1.1rem] font-bold text-accent">{member.role}</p>
                  <p className="mt-4 text-[1.0625rem] leading-[1.55] text-fg-2 text-pretty">{member.bio}</p>
                  {member.contact && (
                    <div className="mt-7 flex flex-wrap gap-2.5">
                      <ChatButtons />
                      <ButtonLink href={LINKEDIN_KIDUS} external ghost>
                        LinkedIn
                      </ButtonLink>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="milestones" className="tint-citron relative mb-3 overflow-clip rounded-[var(--big)] bg-background text-foreground sm:mb-5">
        <div className={`${CONTAINER} py-[clamp(4rem,8vw,8rem)]`}>
          <h2 id="milestones" className="t2">
            Milestones
          </h2>
          <ol className="mt-12 border-t-2 border-foreground lg:mt-16">
            {MILESTONES.map((milestone) => (
              <li key={milestone.event} className="border-b-2 border-foreground py-7 lg:py-9">
                <Reveal className="grid gap-3 md:grid-cols-[minmax(12rem,0.8fr)_2fr] md:items-center md:gap-10">
                  <span className="t2 !leading-[0.85]">{milestone.year}</span>
                  <p className="text-[clamp(1.2rem,1.9vw,1.8rem)] font-semibold leading-[1.25] tracking-[-0.015em] text-pretty">{milestone.event}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CallToAction show="senior-academy" />
    </>
  );
}
