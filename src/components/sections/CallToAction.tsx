import { cardBySlug, type ProjectCard } from '@/content/projects';
import { tintClass, type Tint } from '@/content/showcase';
import ButtonLink from '@/components/ui/Button';
import ProductShot from '@/components/ui/ProductShot';
import { Reveal } from '@/components/ui/motion';
import { CONTAINER, LEAD } from '@/components/ui/styles';

type Screens = Pick<ProjectCard, 'shot' | 'phones'>;

// Real screens on the sheet's right, running off its lower edge. Decorative, because the same pictures are described on
// the project's page.
function ClosingScreens({ shot, phones }: Screens) {
  const [phone, second] = phones;
  return (
    <div aria-hidden="true" className="relative h-[62vw] sm:h-[50vw] lg:h-auto lg:flex-1 lg:self-stretch">
      <div className="tilt absolute inset-0">
        {shot ? (
          <>
            <div className="absolute top-0 left-0 w-[112%] lg:top-[16%] lg:left-[6%] lg:w-[130%]">
              <ProductShot image={shot} alt="" />
            </div>
            {phone && (
              <div className="absolute top-[12%] right-[2%] w-[30%] lg:top-[34%] lg:right-[14%] lg:w-[28%]">
                <ProductShot image={phone} alt="" />
              </div>
            )}
          </>
        ) : (
          <div className="absolute inset-x-0 top-0 flex justify-center gap-6 lg:top-[14%]">
            {[phone, second].filter(Boolean).map((image, i) => (
              <div key={image.src} className={`w-[44%] max-w-[20rem] ${i === 1 ? 'mt-[12%]' : ''}`}>
                <ProductShot image={image} alt="" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// The sheet that ends a page: the studio's cobalt, or the project's own colour, with what to do next.
export function ClosingPanel({
  id,
  tint = 'cobalt',
  badge,
  title,
  text,
  screens,
  children,
}: {
  id: string;
  tint?: Tint;
  badge?: React.ReactNode;
  title: string;
  text: string;
  screens?: Screens;
  children: React.ReactNode;
}) {
  const shown = screens && (screens.shot || screens.phones.length > 0) ? screens : undefined;
  return (
    <section aria-labelledby={id} className={`sheet sheet-card ${tintClass(tint)}`}>
      <div className={`${CONTAINER} flex flex-col gap-12 lg:min-h-[40rem] lg:flex-row lg:items-center lg:gap-10`}>
        <Reveal className={`pt-[clamp(4rem,8vw,8rem)] lg:py-[clamp(5rem,8vw,8rem)] ${shown ? 'lg:w-[54%]' : 'pb-[clamp(4rem,8vw,8rem)]'}`}>
          {badge && <div className="mb-6">{badge}</div>}
          <h2 id={id} className="t2 max-w-[14ch]">
            {title}
          </h2>
          <p className={`${LEAD} mt-7`}>{text}</p>
          <div className="mt-10 flex flex-wrap gap-3">{children}</div>
        </Reveal>
        {shown && <ClosingScreens {...shown} />}
      </div>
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
      <ButtonLink href="/contact">Start a Project</ButtonLink>
      <ButtonLink href={secondary.href} ghost>
        {secondary.label}
      </ButtonLink>
    </ClosingPanel>
  );
}
