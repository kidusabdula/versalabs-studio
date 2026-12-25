import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/ui/motion';
import { Disc } from '@/components/ui/ProductShot';
import { BUTTON_PRIMARY, BUTTON_SECONDARY, CONTAINER, H1, LEAD, PANEL, PANEL_PAD, SECTION } from '@/components/ui/styles';

// The panel that ends a page: cobalt, or the project's own colour, with what to do next.
export function ClosingPanel({
  id,
  tint = 'tint-cobalt',
  badge,
  title,
  text,
  children,
}: {
  id: string;
  tint?: string;
  badge?: React.ReactNode;
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={SECTION}>
      <Reveal className={CONTAINER}>
        <div className={`${PANEL} ${tint}`}>
          <Disc className="-right-[10%] -bottom-[70%] w-[62%] min-w-[380px]" />
          <div className={`relative ${PANEL_PAD} py-16 md:py-24`}>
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
// products.
export default function CallToAction({
  title = 'Tell Us What Your Business Needs',
  text = 'Ask for a demo of one of our products, or tell us about the software you have in mind. We reply by email.',
  secondary = { href: '/products', label: 'See Our Products' },
}: {
  title?: string;
  text?: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <ClosingPanel id="get-in-touch" title={title} text={text}>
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
