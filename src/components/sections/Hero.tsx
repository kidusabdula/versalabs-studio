import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ProjectCard } from '@/content/projects';
import ScreenWall from '@/components/sections/ScreenWall';
import { BUTTON_PRIMARY, BUTTON_SECONDARY, CONTAINER, DISPLAY, EYEBROW, LEAD, PANEL, PANEL_PAD } from '@/components/ui/styles';

// The home page's first view: what we do, in one line, beside a wall of real screens that runs off the panel. The
// heading and lead are server text with no entrance animation, and each picture is smaller than the heading, so the
// text stays the largest paint.
export default function Hero({ tiles }: { tiles: ProjectCard[] }) {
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

          <ScreenWall tiles={tiles} />
        </div>
      </div>
    </section>
  );
}
