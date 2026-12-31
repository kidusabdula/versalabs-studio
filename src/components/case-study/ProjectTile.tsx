import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ProjectCard } from '@/content/projects';
import { KIND_LABEL } from '@/content/labels';
import { tintClass } from '@/content/showcase';
import ProductShot from '@/components/ui/ProductShot';
import { StatusBadge } from '@/components/ui/Badge';
import Name from '@/components/ui/Name';
import { BADGE } from '@/components/ui/styles';

// Every product and client story is shown as one of these: a tile in the project's own colour, its name large, and its
// real screens running off the bottom edge, which turn when the tile is pointed at. The project's page opens in the
// same colour. The pictures are decorative here (alt=""): the title names the link, and the project's page shows the
// same pictures with their descriptions.

// A client's work says its industry; anything else says what it is, so it never reads as a client's.
export const workLabel = (project: Pick<ProjectCard, 'kind' | 'industry'>) =>
  project.kind === 'client' ? project.industry.join(', ') : KIND_LABEL[project.kind];

function TileMedia({ project, eager }: { project: ProjectCard; eager: boolean }) {
  const { shot, phones } = project;
  const phone = phones[0];
  return (
    <div className="relative mt-auto h-[58vw] sm:h-[20rem] lg:h-[clamp(17rem,25vw,26rem)]">
      {shot ? (
        <>
          <div className={`turn absolute top-0 -bottom-10 left-6 sm:left-9 ${phone ? 'right-[17%]' : 'right-6 sm:right-9'}`}>
            <ProductShot image={shot} alt="" eager={eager} fill />
          </div>
          {phone && (
            <div className="turn turn-more absolute top-[13%] right-6 w-[27%] max-w-[13rem] sm:right-9">
              <ProductShot image={phone} alt="" eager={eager} />
            </div>
          )}
        </>
      ) : (
        phone && (
          <div className="absolute inset-x-6 top-0 flex justify-center gap-5">
            {phones.slice(0, 2).map((image, i) => (
              <div key={image.src} className={`turn w-[56%] max-w-[18rem] ${i === 1 ? 'mt-12 max-sm:hidden' : ''}`}>
                <ProductShot image={image} alt="" eager={eager} />
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
}

export default function ProjectTile({
  project,
  headingLevel = 'h3',
  eager = false,
}: {
  project: ProjectCard;
  // Heading level inside the page's outline: h2 on a listing, h3 under a section heading.
  headingLevel?: 'h2' | 'h3';
  // Tiles in the first view load their pictures at once; the rest load as they scroll in.
  eager?: boolean;
}) {
  const Heading = headingLevel;
  return (
    <Link
      href={project.href}
      className={`group ${tintClass(project.tint)} relative flex h-full flex-col overflow-clip rounded-[var(--big)] bg-background text-foreground`}
    >
      <div className="relative flex items-start justify-between gap-5 px-6 pt-7 pb-9 sm:px-9 sm:pt-9">
        <div className="@container min-w-0 flex-1">
          {project.section === 'products' ? <StatusBadge status={project.status} /> : <span className={BADGE}>{workLabel(project)}</span>}
          <Heading className="t3 mt-3 !text-[min(13.2cqw,3.2rem)] !leading-[0.98]">
            <Name>{project.title}</Name>
          </Heading>
          <p className="mt-3 max-w-[32ch] text-[1.12rem] leading-[1.35] text-fg-2 text-pretty">{project.subtitle}</p>
        </div>
        <span className="round" aria-hidden="true">
          <ArrowRight className="h-5 w-5" strokeWidth={2.6} />
        </span>
      </div>
      <TileMedia project={project} eager={eager} />
    </Link>
  );
}

// The same project as a wide bar, for a list of many: its colour, its name very large, and its screen rising from the
// bar's lower edge when it is pointed at. Bars overlap like a stack of cards.
export function ProjectBar({ project, last }: { project: ProjectCard; last: boolean }) {
  return (
    <Link
      href={project.href}
      className={`group ${tintClass(project.tint)} relative flex items-center gap-5 overflow-clip rounded-t-[var(--big)] bg-background px-6 pt-7 text-foreground transition-[padding] duration-500 ease-[var(--ease)] sm:px-10 md:pt-9 lg:hover:pt-14 ${
        last ? 'rounded-b-[var(--big)] pb-7 md:pb-9' : 'pb-[calc(var(--big)+1.75rem)] md:pb-[calc(var(--big)+2rem)]'
      }`}
    >
      <span className="t3 min-w-0 flex-1 !text-[clamp(1.75rem,4.2vw,4.2rem)] !leading-[0.98]">
        <Name>{project.title}</Name>
        <span className="mt-2 block text-[1.05rem] font-medium leading-[1.35] tracking-normal text-fg-2 [font-stretch:100%] lg:hidden">{project.subtitle}</span>
      </span>
      <span className="hidden w-[24rem] text-[1.12rem] leading-[1.35] text-fg-2 text-pretty lg:block min-[1400px]:mr-[14rem] min-[1400px]:w-[17rem]">{project.subtitle}</span>
      {project.shot && (
        <span aria-hidden="true" className="absolute top-[calc(100%+3rem)] right-[8rem] hidden w-[13rem] rotate-6 transition-transform duration-500 ease-[var(--spring)] group-hover:-translate-y-[118%] group-hover:-rotate-3 min-[1400px]:block">
          <ProductShot image={project.shot} alt="" />
        </span>
      )}
      <span className="round" aria-hidden="true">
        <ArrowRight className="h-5 w-5" strokeWidth={2.6} />
      </span>
    </Link>
  );
}
