import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import CallToAction from '@/components/sections/CallToAction';
import { HowWeWork, SectionHeader } from '@/components/sections/HomeSections';
import PageHero from '@/components/sections/PageHero';
import { Reveal } from '@/components/ui/motion';
import { Disc } from '@/components/ui/ProductShot';
import ServiceIcon from '@/components/ui/ServiceIcon';
import { BODY, BUTTON_PRIMARY, BUTTON_SECONDARY, CARD, CONTAINER, H2, H3, SECTION, TEXT_LINK } from '@/components/ui/styles';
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
        eyebrow="Services"
        title="Software Built"
        accent="Around Your Business"
        text="When a ready-made product doesn't fit, we design and build the system your business needs: a custom ERP, an online store, a website or an AI tool. Then we help your team use it."
        tiles={pageTiles('services')}
      >
        <Link href="/contact" className={BUTTON_PRIMARY}>
          Start a Project
          <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
        </Link>
        <Link href="/products" className={BUTTON_SECONDARY}>
          See Our Products
        </Link>
      </PageHero>

      {/* One card per service: what it is on the left, what you get on its own colour on the right. */}
      <div className={`${CONTAINER} flex flex-col gap-3 pt-3 sm:gap-5 sm:pt-5`}>
        {SERVICES.map((service) => {
          const examples = serviceExamples(service);
          return (
            <section
              key={service.id}
              id={service.id}
              aria-labelledby={`${service.id}-title`}
              className={`${CARD} grid scroll-mt-24 gap-3 p-3 lg:grid-cols-2 lg:rounded-[40px] lg:p-4`}
            >
              <div className="flex flex-col items-start px-4 py-8 sm:px-8 md:py-12 lg:px-10">
                <ServiceIcon service={service} />
                <h2 id={`${service.id}-title`} className={`${H2} mt-8`}>
                  {service.title}
                </h2>
                <p className="mt-5 max-w-[36ch] font-display text-[21px] leading-[1.35] tracking-[-0.015em] text-foreground text-pretty md:text-[24px]">
                  {service.promise}
                </p>
                <p className={`${BODY} mt-4 max-w-[58ch] text-[17px]`}>{service.description}</p>
                <Link href={`/contact?service=${service.id}`} className={`${TEXT_LINK} mt-8`}>
                  Talk to Us About {service.short}
                  <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover/link:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
              <div className={`${tintClass(service.tint)} relative flex flex-col justify-between gap-12 overflow-hidden rounded-[20px] bg-background px-6 py-10 text-foreground sm:px-10 md:py-12 lg:rounded-[28px]`}>
                <Disc className="-right-[30%] -bottom-[50%] w-[100%]" />
                <div className="relative">
                  <h3 className={H3}>What You Get</h3>
                  <ul className="mt-6 grid gap-5">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3.5 text-[18px] leading-[1.45] text-foreground md:text-[20px]">
                        <Check className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
                {examples.length > 0 && (
                  <div className="relative">
                    <h3 className="text-[15px] font-medium text-fg-3">See it in</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {examples.map((example) => (
                        <li key={example.slug}>
                          <Link
                            href={example.href}
                            className="inline-flex min-h-10 items-center rounded-full bg-wash px-4 text-[15px] font-medium text-foreground transition-colors hover:bg-btn hover:text-btn-fg"
                          >
                            {example.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <HowWeWork steps={HOW_WE_WORK} />

      <section aria-labelledby="what-to-expect" className={SECTION}>
        <Reveal className={CONTAINER}>
          <SectionHeader id="what-to-expect" eyebrow="Working With Us" title="What You Can Expect" />
          <ul className="grid gap-3 sm:gap-5 md:grid-cols-3">
            {EXPECT.map((item) => (
              <li key={item.title} className={`${CARD} p-6 md:p-8`}>
                <h3 className={H3}>{item.title}</h3>
                <p className={`${BODY} mt-3`}>{item.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <CallToAction show="revax-addis" secondary={{ href: '/products', label: 'See Our Products' }} />
    </>
  );
}
