import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectCard } from '@/content/projects';
import { KIND_LABEL } from '@/content/labels';
import { tintClass } from '@/content/showcase';
import ProductShot, { Disc } from '@/components/ui/ProductShot';
import { StatusBadge } from '@/components/ui/Badge';
import Name from '@/components/ui/Name';
import { BADGE, ROUND_ARROW } from '@/components/ui/styles';

// Every product and client story is shown as one of these: a tile in the project's own colour, its name large, and its
// real screens running off the bottom edge. The pictures are decorative here (alt=""): the title names the link, and
// the project's page shows the same pictures with their descriptions.

const LIFT = 'transition-transform duration-500 ease-out group-hover:-translate-y-2';

function TileMedia({ project, eager }: { project: ProjectCard; eager: boolean }) {
  const { shot, phones } = project;
  const phone = phones[0];
  return (
    <div className="relative mt-auto h-[230px] sm:h-[320px] lg:h-[350px]">
      {shot ? (
        <>
          {/* The shot runs off the bottom edge only, so the tile's colour still frames it on both sides. */}
          <div className={`absolute top-1 -bottom-6 left-6 sm:left-8 ${phone ? 'right-14 sm:right-20' : 'right-6 sm:right-8'} ${LIFT}`}>
            <ProductShot image={shot} alt="" eager={eager} fill />
          </div>
          {phone && (
            <div className={`absolute top-10 right-5 w-[30%] max-w-[190px] sm:top-16 sm:right-8 sm:w-[24%] sm:min-w-[140px] ${LIFT} delay-75`}>
              <ProductShot image={phone} alt="" eager={eager} />
            </div>
          )}
        </>
      ) : (
        phone && (
          <div className={`absolute top-1 left-1/2 w-[62%] max-w-[300px] -translate-x-1/2 ${LIFT}`}>
            <ProductShot image={phone} alt="" eager={eager} />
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
  const bare = !project.shot && project.phones.length === 0;
  return (
    <Link
      href={project.href}
      className={`group ${tintClass(project.tint)} relative flex h-full flex-col overflow-hidden rounded-[24px] bg-background text-foreground lg:rounded-[32px]`}
    >
      <Disc className="-right-[22%] -bottom-[34%] w-[92%] max-w-[720px]" />
      <div className="relative flex items-start justify-between gap-4 px-6 pt-6 pb-8 sm:px-8 sm:pt-8">
        <div className="min-w-0">
          {project.section === 'products' ? (
            <StatusBadge status={project.status} />
          ) : (
            // A client's work says its industry; anything else says what it is, so it never reads as a client's.
            <span className={BADGE}>{project.kind === 'client' ? project.industry.join(', ') : KIND_LABEL[project.kind]}</span>
          )}
          <Heading className="mt-4 font-display text-[30px] font-semibold leading-[1.02] tracking-[-0.035em] text-foreground text-balance sm:text-[36px]">
            <Name>{project.title}</Name>
          </Heading>
          <p className="mt-3 max-w-[32ch] text-[17px] leading-[1.4] text-fg-2 text-pretty">{project.subtitle}</p>
        </div>
        <span className={ROUND_ARROW}>
          <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      {bare ? (
        // No pictures to show: the project in a sentence, set large, instead of a made-up screen.
        <p className="relative mt-auto px-6 pt-10 pb-8 font-display text-[21px] leading-[1.32] tracking-[-0.02em] text-foreground text-pretty sm:px-8 sm:text-[24px]">
          {project.summary}
        </p>
      ) : (
        <TileMedia project={project} eager={eager} />
      )}
    </Link>
  );
}
