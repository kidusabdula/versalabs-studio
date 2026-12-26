import type { ProjectCard } from '@/content/projects';
import { tintClass } from '@/content/showcase';
import ProductShot, { Disc } from '@/components/ui/ProductShot';

// One picture in the wall: a coloured tile with a real screen on it.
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

// The right side of a page's first panel: four real screens. On a phone, two tiles side by side, cut by the panel's
// edge; on a desktop, two columns that run off the top and the bottom. Decorative, because each project is named and
// linked elsewhere. Every picture stays smaller than the heading, so the heading is still the largest paint.
export default function ScreenWall({ tiles, short = false }: { tiles: ProjectCard[]; short?: boolean }) {
  const [a, b, c, d] = tiles;
  return (
    <div aria-hidden="true" className={`relative ${short ? 'h-[180px]' : 'h-[230px]'} sm:h-[340px] lg:col-span-5 lg:h-auto`}>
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
  );
}
