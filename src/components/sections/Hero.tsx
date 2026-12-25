import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ProjectCard } from '@/content/projects';
import { tintClass } from '@/content/showcase';
import ProductShot, { Disc } from '@/components/ui/ProductShot';
import { BUTTON_PRIMARY, BUTTON_SECONDARY, CONTAINER, DISPLAY, EYEBROW, LEAD, PANEL, PANEL_PAD } from '@/components/ui/styles';

// One picture in the wall: a coloured tile with a real screen on it. Decorative, because each project has its own
// linked tile further down.
function WallTile({ project, className, eager }: { project: ProjectCard; className: string; eager: boolean }) {
  const phone = project.shot ? undefined : project.phones[0];
  return (
    <div className={`${tintClass(project.tint)} relative overflow-hidden rounded-[18px] bg-background lg:rounded-[28px] ${className}`}>
      <Disc className="-right-[30%] -bottom-[30%] w-[110%]" />
      <div className={phone ? 'absolute bottom-0 left-[8%] w-[84%]' : 'absolute top-[14%] left-[10%] w-[150%]'}>
        <ProductShot image={(project.shot ?? phone)!} alt="" eager={eager} />
      </div>
    </div>
  );
}

// The home page's first view: what we do, in one line, beside a wall of real screens that runs off the panel. The
// heading and lead are server text with no entrance animation, and each picture is smaller than the heading, so the
// text stays the largest paint.
export default function Hero({ tiles }: { tiles: ProjectCard[] }) {
  const [a, b, c, d] = tiles;
  return (
    <section aria-labelledby="hero-heading" className={`${CONTAINER} pt-3`}>
      <div className={`${PANEL} ink`}>
        <div className={`relative ${PANEL_PAD} grid gap-12 pt-14 md:pt-20 lg:min-h-[680px] lg:grid-cols-12 lg:gap-14 lg:py-0`}>
          <div className="lg:col-span-7 lg:self-center lg:py-20">
            <span className={EYEBROW}>Product Studio, Addis Ababa</span>
            <h1 id="hero-heading" className={`${DISPLAY} mt-5 lg:text-[84px]`}>
              Software That <span className="text-accent">Runs Your Business</span>
            </h1>
            <p className={`${LEAD} mt-7 max-w-[50ch]`}>
              VersaLabs Studio makes business software products, and builds custom systems for companies in Ethiopia and
              abroad: ERP, online stores, websites and AI tools.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/products" className={BUTTON_PRIMARY}>
                Explore the Products
                <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
              </Link>
              <Link href="/contact" className={BUTTON_SECONDARY}>
                Start a Project
              </Link>
            </div>
          </div>

          {/* On a phone: two tiles side by side, cut by the panel's edge. On a desktop: two columns that run off the top
              and the bottom. */}
          <div aria-hidden="true" className="relative h-[230px] sm:h-[340px] lg:col-span-5 lg:h-auto">
            <div className="absolute inset-0 grid grid-cols-2 gap-3 lg:inset-y-0 lg:-right-6 lg:left-0 lg:gap-5">
              <div className="flex flex-col gap-3 lg:-mt-16 lg:gap-5">
                <WallTile project={a} eager className="h-[270px] sm:h-[400px] lg:h-[330px]" />
                <WallTile project={c} eager={false} className="hidden h-[480px] shrink-0 lg:block" />
              </div>
              <div className="flex flex-col gap-3 lg:mt-14 lg:gap-5">
                <WallTile project={b} eager className="h-[270px] sm:h-[400px] lg:h-[400px]" />
                <WallTile project={d} eager={false} className="hidden h-[330px] shrink-0 lg:block" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
