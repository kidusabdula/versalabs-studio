import Link from 'next/link';
import { Check } from 'lucide-react';
import CallToAction from '@/components/sections/CallToAction';
import { HowWeWork, SectionHeader } from '@/components/sections/HomeSections';
import PageHero from '@/components/sections/PageHero';
import ButtonLink from '@/components/ui/Button';
import ServiceIcon from '@/components/ui/ServiceIcon';
import { BODY, CARD, CONTAINER, LEAD, PILL, PILL_IDLE } from '@/components/ui/styles';
import { pageTiles } from '@/content/home';
import { HOW_WE_WORK, SERVICES, serviceExamples } from '@/content/services';
import { tintClass } from '@/content/showcase';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Services',
  description:
    'Custom ERP and business systems, online stores, websites and AI tools, designed and built for your business by VersaLabs Studio in Addis Ababa.',
  path: '/services',
});

// What we build for clients, one offer at a time: what it does for the business, what you get, and who we've done it
// for. Server-rendered; the first view has no entrance animation, so the copy is on screen from the first frame.
const EXPECT = [
  {
    title: 'Clear Scope and Milestones',
    text: 'We agree on what we are building and when before we start, and you see working software along the way.',
  },
  {
    title: 'Built Around Your Business',
    text: 'Every system follows the way your company already works, not a generic template.',
  },
  {
    title: 'Support After Launch',
    text: 'We train your team and stay on after launch. Support is agreed with you up front.',
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Software Built Around Your Business"
        tint="ink"
        text="When a ready-made product doesn't fit, we design and build the system your business needs: a custom ERP, an online store, a website or an AI tool. Then we help your team use it."
        tiles={pageTiles('services')}
      >
        <ButtonLink href="/contact">
          Start a Project
        </ButtonLink>
        <ButtonLink href="/products" ghost>
          See Our Products
        </ButtonLink>
      </PageHero>

      {/* One sheet per service, each in its own colour and sliding over the one before. */}
      <div className="mt-3 sm:mt-5">
        {SERVICES.map((service, i) => {
          const examples = serviceExamples(service);
          return (
            <section
              key={service.id}
              id={service.id}
              aria-labelledby={`${service.id}-title`}
              className={`${tintClass(service.tint)} relative scroll-mt-[var(--header)] overflow-clip rounded-t-[var(--big)] bg-background text-foreground ${i > 0 ? '-mt-[var(--big)]' : ''} ${i === SERVICES.length - 1 ? 'rounded-b-[var(--big)]' : ''}`}
            >
              <div className={`${CONTAINER} grid gap-12 pt-[clamp(3.5rem,7vw,7rem)] pb-[calc(var(--big)+clamp(3.5rem,7vw,7rem))] lg:grid-cols-12 lg:gap-14`}>
                <div className="flex flex-col items-start lg:col-span-7">
                  <span className="grow">
                    <ServiceIcon id={service.id} className="h-[clamp(4.5rem,8vw,8rem)] w-auto" />
                  </span>
                  <h2 id={`${service.id}-title`} className="t2 mt-8 max-w-[13ch]">
                    {service.title}
                  </h2>
                  <p className="t4 mt-6 max-w-[34ch] !text-[clamp(1.3rem,1.7vw,1.7rem)]">{service.promise}</p>
                  <p className={`${LEAD} mt-5`}>{service.description}</p>
                  <div className="mt-10 flex flex-wrap gap-3">
                    <ButtonLink href={`/contact?service=${service.id}`}>Talk to Us About {service.short}</ButtonLink>
                    {service.page && (
                      <ButtonLink href={service.page} ghost>
                        More About {service.short}
                      </ButtonLink>
                    )}
                  </div>
                </div>
                <div className="flex flex-col justify-between gap-12 lg:col-span-5">
                  <div>
                    <h3 className="t3">What You Get</h3>
                    <ul className="mt-6 border-t-2 border-line">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-4 border-b-2 border-line py-5 text-[1.2rem] font-semibold leading-[1.35] text-foreground">
                          <Check className="mt-0.5 h-6 w-6 shrink-0" strokeWidth={3} aria-hidden="true" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {examples.length > 0 && (
                    <div>
                      <h3 className="font-bold text-fg-2">See it in</h3>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {examples.map((example) => (
                          <li key={example.slug}>
                            <Link href={example.href} className={`${PILL} ${PILL_IDLE}`}>
                              {example.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <HowWeWork steps={HOW_WE_WORK} />

      <section aria-labelledby="what-to-expect" className="pb-[clamp(4.5rem,9vw,9rem)]">
        <div className={CONTAINER}>
          <SectionHeader id="what-to-expect" title="What You Can Expect" />
          <ul className="grid gap-3 sm:gap-5 md:grid-cols-3">
            {EXPECT.map((item) => (
              <li key={item.title} className={`${CARD} grow flex flex-col p-7 md:p-9 lg:min-h-[22rem]`}>
                <h3 className="t3">{item.title}</h3>
                <p className={`${BODY} mt-5 !text-[1.12rem] md:mt-auto md:pt-10`}>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CallToAction show="revax-store" />
    </>
  );
}
