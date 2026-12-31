import { Check, Plus } from 'lucide-react';
import JsonLd from '@/components/case-study/JsonLd';
import ProjectTile from '@/components/case-study/ProjectTile';
import { ClosingPanel } from '@/components/sections/CallToAction';
import { HowWeWork, SectionHeader } from '@/components/sections/HomeSections';
import PageHero from '@/components/sections/PageHero';
import ButtonLink from '@/components/ui/Button';
import ChatButtons from '@/components/ui/ChatButtons';
import { CARD, CONTAINER, LEAD, SECTION } from '@/components/ui/styles';
import type { Offer } from '@/content/offers';
import { cardBySlug } from '@/content/projects';
import { HOW_WE_WORK, SERVICES } from '@/content/services';
import { tintClass } from '@/content/showcase';
import { SITE_NAME, SITE_URL } from '@/lib/site';

// One offer, for someone who came from a search or a message and hasn't seen the rest of the site: what it is, how to
// reach us, why it helps, stores or sites we've built, what you get, and the questions people ask first. The questions
// are on the page and in the search data from the same list.
export default function OfferPage({ offer }: { offer: Offer }) {
  const service = SERVICES.find(({ id }) => id === offer.service)!;
  const proof = offer.proof.slugs.map(cardBySlug);
  const url = `${SITE_URL}${offer.path}`;

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              name: offer.title,
              description: offer.description,
              url,
              serviceType: service.title,
              provider: { '@id': `${SITE_URL}/#organization` },
              areaServed: { '@type': 'Country', name: 'Ethiopia' },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
                { '@type': 'ListItem', position: 2, name: offer.title, item: url },
              ],
            },
            {
              '@type': 'FAQPage',
              mainEntity: offer.questions.map(({ question, answer }) => ({
                '@type': 'Question',
                name: question,
                acceptedAnswer: { '@type': 'Answer', text: answer },
              })),
            },
          ],
        }}
      />

      <PageHero title={offer.heading} text={offer.intro} tint={service.tint} tiles={proof}>
        <ChatButtons about={offer.about} large />
      </PageHero>

      <section aria-labelledby="why" className={SECTION}>
        <div className={CONTAINER}>
          <SectionHeader id="why" title={offer.reasons.heading} />
          <ul className="grid gap-3 sm:gap-5 md:grid-cols-2">
            {offer.reasons.items.map((item, i) => (
              <li key={item.title} className={`grow ${tintClass((['cobalt', 'citron', 'mint', 'lilac'] as const)[i % 4])} flex flex-col rounded-[var(--big)] bg-background px-7 py-10 text-foreground sm:px-10 lg:min-h-[20rem] lg:p-12`}>
                <h3 className="t3">{item.title}</h3>
                <p className={`${LEAD} mt-5 md:mt-auto md:pt-10`}>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="proof" className="pb-[clamp(4.5rem,9vw,9rem)]">
        <div className={CONTAINER}>
          <SectionHeader id="proof" title={offer.proof.heading} intro={offer.proof.intro} more={{ href: '/work', label: 'See All Client Work' }} />
          <ul className="grid gap-3 sm:gap-5 md:grid-cols-2">
            {proof.map((card) => (
              <li key={card.slug} className="grow">
                <ProjectTile project={card} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="what-you-get" className={`sheet ${tintClass(service.tint)}`}>
        <div className={`${CONTAINER} ${SECTION} grid gap-12 lg:grid-cols-2 lg:gap-20`}>
          <div>
            <h2 id="what-you-get" className="t2">
              What You Get
            </h2>
            <p className={`${LEAD} mt-7`}>{service.description}</p>
          </div>
          <ul className="border-t-2 border-line">
            {service.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-4 border-b-2 border-line py-5 text-[1.2rem] font-semibold leading-[1.35]">
                <Check className="mt-0.5 h-6 w-6 shrink-0" strokeWidth={3} aria-hidden="true" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HowWeWork steps={HOW_WE_WORK} />

      <section aria-labelledby="questions" className="pb-[clamp(4.5rem,9vw,9rem)]">
        <div className={CONTAINER}>
          <SectionHeader id="questions" title="Questions People Ask" />
          <ul className="grid gap-3">
            {offer.questions.map(({ question, answer }) => (
              <li key={question} className={CARD}>
                <details className="group/q">
                  <summary className="flex min-h-[4.5rem] cursor-pointer list-none items-center justify-between gap-6 rounded-[var(--round)] px-6 py-5 sm:px-9 [&::-webkit-details-marker]:hidden">
                    <h3 className="t4">{question}</h3>
                    <Plus className="h-7 w-7 shrink-0 transition-transform duration-300 group-open/q:rotate-45" strokeWidth={2.8} aria-hidden="true" />
                  </summary>
                  <p className={`${LEAD} px-6 pb-8 sm:px-9`}>{answer}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingPanel id="get-in-touch" title={offer.closing.title} text={offer.closing.text} screens={cardBySlug(offer.closing.show)}>
        <ChatButtons about={offer.about} large />
        <ButtonLink href={`/contact?service=${service.id}`} ghost>
          Use the Form
        </ButtonLink>
      </ClosingPanel>
    </>
  );
}
