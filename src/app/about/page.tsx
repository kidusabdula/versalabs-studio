import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import CallToAction from '@/components/sections/CallToAction';
import { SectionHeader } from '@/components/sections/HomeSections';
import { Reveal } from '@/components/ui/motion';
import PageHero from '@/components/sections/PageHero';
import { Disc } from '@/components/ui/ProductShot';
import { BODY, BUTTON_PRIMARY, CARD, CONTAINER, H2, H3, LEAD, PANEL, PANEL_PAD, SECTION } from '@/components/ui/styles';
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
    tint: 'tint-violet',
  },
  {
    title: 'Custom Software',
    text: 'When a ready-made product doesn’t fit, we build what your business needs: a custom ERP, an online store, a website or an AI tool.',
    href: '/services',
    link: 'See Our Services',
    tint: 'tint-lime',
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
      <span className="font-display text-[88px] font-semibold tracking-[-0.05em] text-foreground">{initials}</span>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About VersaLabs Studio"
        title="A Product Studio"
        accent="in Addis Ababa"
        text="VersaLabs Studio makes business software. We make products of our own and build custom systems for companies, organisations and events in Ethiopia and abroad, then help their teams put it to work."
        tiles={pageTiles('about')}
      />

      <section aria-label="What we do" className={`${CONTAINER} pt-3 sm:pt-5`}>
        <ul className="grid gap-3 sm:gap-5 md:grid-cols-2">
          {OFFERS.map((offer) => (
            <li key={offer.title} className={`${PANEL} ${offer.tint} flex flex-col items-start px-6 py-10 sm:px-10 md:py-14 lg:px-14`}>
              <Disc className="-right-[24%] -bottom-[60%] w-[90%]" />
              <h2 className={`${H2} relative`}>{offer.title}</h2>
              <p className={`${LEAD} relative mt-5 mb-10 flex-1`}>{offer.text}</p>
              <Link href={offer.href} className={`${BUTTON_PRIMARY} relative`}>
                {offer.link}
                <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="how-we-work-with-you" className={SECTION}>
        <Reveal className={CONTAINER}>
          <SectionHeader id="how-we-work-with-you" eyebrow="Our Approach" title="How We Work With You" />
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {PRINCIPLES.map((principle) => (
              <li key={principle.title} className={`${CARD} p-6 md:p-8`}>
                <h3 className={H3}>{principle.title}</h3>
                <p className={`${BODY} mt-3`}>{principle.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section aria-labelledby="team" className={SECTION}>
        <Reveal className={CONTAINER}>
          <SectionHeader
            id="team"
            eyebrow="People"
            title="The People You'll Work With"
            intro="A small team, so you work directly with the people designing and building your software."
          />
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {VISIBLE_TEAM.map((member) => (
              <li key={member.name} className={`${CARD} flex h-full flex-col overflow-hidden`}>
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-2">
                  {member.portrait ? (
                    <Image
                      src={member.portrait}
                      alt={member.name}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 50vw, 300px"
                    />
                  ) : (
                    <Initials name={member.name} />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className={H3}>{member.name}</h3>
                  <p className="mt-1 text-[16px] font-medium text-accent">{member.role}</p>
                  <p className={`${BODY} mt-3`}>{member.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section aria-labelledby="milestones" className={SECTION}>
        <Reveal className={CONTAINER}>
          <div className={`${PANEL} ink ${PANEL_PAD} grid gap-10 py-14 md:py-20 lg:grid-cols-12`}>
            <h2 id="milestones" className={`${H2} lg:col-span-4`}>
              Milestones
            </h2>
            <ol className="lg:col-span-8">
              {MILESTONES.map((milestone) => (
                <li
                  key={milestone.event}
                  className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4 border-t border-line py-6 first:border-t-0 first:pt-2 md:grid-cols-[8rem_minmax(0,1fr)]"
                >
                  <span className="font-display text-[22px] font-semibold tracking-[-0.03em] text-accent md:text-[28px] md:leading-[1.2]">{milestone.year}</span>
                  <p className="text-[18px] leading-[1.5] text-foreground md:text-[20px]">{milestone.event}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      <CallToAction show="senior-academy" />
    </>
  );
}
