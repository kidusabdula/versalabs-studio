import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/ui/motion';
import { cardBySlug, type ProjectCard } from '@/content/projects';
import ProductShot, { Disc } from '@/components/ui/ProductShot';
import { BUTTON_PRIMARY, BUTTON_SECONDARY, CONTAINER, H1, LEAD, PANEL, PANEL_PAD, SECTION } from '@/components/ui/styles';

type Screens = Pick<ProjectCard, 'shot' | 'phones'>;

// Real screens in the panel's right half, running off its bottom edge. Desktop only: a phone goes straight to the
// buttons, and never downloads them. Decorative, because the same pictures are described on the project's page.
function ClosingScreens({ shot, phones }: Screens) {
  const [phone, second] = phones;
  return (
    <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[44%] lg:block">
      {shot ? (
        <>
          <div className="absolute top-[22%] -right-16 -bottom-6 left-0">
            <ProductShot image={shot} alt="" fill />
          </div>
          {phone && (
            <div className="absolute top-[38%] -left-6 w-[190px]">
              <ProductShot image={phone} alt="" />
            </div>
          )}
        </>
      ) : (
        <>
          {second && (
            <div className="absolute top-[30%] left-[4%] w-[280px]">
              <ProductShot image={second} alt="" />
            </div>
          )}
          <div className="absolute top-[14%] right-[10%] w-[300px]">
            <ProductShot image={phone} alt="" />
          </div>
        </>
      )}
    </div>
  );
}

// The panel that ends a page: cobalt, or the project's own colour, with what to do next and the project's screens.
export function ClosingPanel({
  id,
  tint = 'tint-cobalt',
  badge,
  title,
  text,
  screens,
  children,
}: {
  id: string;
  tint?: string;
  badge?: React.ReactNode;
  title: string;
  text: string;
  screens?: Screens;
  children: React.ReactNode;
}) {
  const shown = screens && (screens.shot || screens.phones.length > 0) ? screens : undefined;
  return (
    <section aria-labelledby={id} className={SECTION}>
      <Reveal className={CONTAINER}>
        <div className={`${PANEL} ${tint}`}>
          <Disc className="-right-[10%] -bottom-[70%] w-[62%] min-w-[380px]" />
          {shown && <ClosingScreens {...shown} />}
          <div className={`relative ${PANEL_PAD} py-16 md:py-24 ${shown ? 'lg:w-[51%] lg:pr-0' : ''}`}>
            {badge && <div className="mb-6">{badge}</div>}
            <h2 id={id} className={`${H1} max-w-[17ch]`}>
              {title}
            </h2>
            <p className={`${LEAD} mt-6`}>{text}</p>
            <div className="mt-10 flex flex-wrap gap-3">{children}</div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

// A page's closing call to action: one primary action (talk to us) and one way to keep reading, which defaults to the
// products. `show` is the project whose screens stand beside it.
export default function CallToAction({
  title = 'Tell Us What Your Business Needs',
  text = 'Ask for a demo of one of our products, or tell us about the software you have in mind. We reply by email.',
  show = 'versa-estate',
  secondary = { href: '/products', label: 'See Our Products' },
}: {
  title?: string;
  text?: string;
  show?: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <ClosingPanel id="get-in-touch" title={title} text={text} screens={cardBySlug(show)}>
      <Link href="/contact" className={BUTTON_PRIMARY}>
        Start a Project
        <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
      </Link>
      <Link href={secondary.href} className={BUTTON_SECONDARY}>
        {secondary.label}
      </Link>
    </ClosingPanel>
  );
}
