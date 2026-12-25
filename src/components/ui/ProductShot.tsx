import Image from 'next/image';
import type { GalleryImage } from '@/content/schema';
import { isPortrait } from '@/lib/shots';

// How the site shows a product: the real screen, with nothing drawn around it that isn't there. A desktop screen has
// round corners and a soft shadow; a phone screen sits in a dark bezel; a mockup (a picture that is already composed,
// or a phone already cut out) is shown as it is. The frame fixes the shape before the image loads, so nothing shifts.

const DESKTOP_RATIO = 16 / 10;

// A screenshot slightly wider than 16:10 (a 16:9 capture) is cropped from the top left, where an app keeps its menu
// and a website its logo.
function desktopFit(image: Pick<GalleryImage, 'width' | 'height'>) {
  return Math.abs(image.width / image.height - DESKTOP_RATIO) < 0.02 ? 'object-cover object-top' : 'object-cover object-left-top';
}

export function BrowserFrame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-surface shadow-shot sm:rounded-[16px] ${className}`}>
      {children}
    </div>
  );
}

// The corner radius and the bezel are percentages, so the phone keeps its shape at any size.
export function PhoneFrame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative aspect-[0.475] w-full rounded-[13%/6.2%] bg-bezel shadow-shot ${className}`}>
      <div className="absolute inset-x-[2.4%] inset-y-[1.15%] overflow-hidden rounded-[11%/5.2%] bg-surface">{children}</div>
    </div>
  );
}

interface ShotProps {
  image: GalleryImage;
  // Only used if the host resizes images again; today every image is served as it is (next.config.ts).
  sizes?: string;
  // The lead shot of a page: preloaded and fetched first.
  priority?: boolean;
  // In the first view, but not the largest thing in it: loaded at once, not preloaded.
  eager?: boolean;
  // A desktop picture fills its parent instead of keeping its own shape, cropped from the top left: for a tile, where it
  // runs off the bottom edge.
  fill?: boolean;
  // Pass "" where the shot is decorative (a tile whose title names the link).
  alt?: string;
  className?: string;
}

// One image in the frame that suits it.
export default function ProductShot({ image, sizes = '(max-width: 1024px) 100vw, 1200px', priority = false, eager = false, fill = false, alt = image.alt, className = '' }: ShotProps) {
  const picture = (fit: string) => (
    <Image
      src={image.src}
      alt={alt}
      fill
      sizes={sizes}
      preload={priority}
      fetchPriority={priority ? 'high' : undefined}
      loading={eager && !priority ? 'eager' : undefined}
      className={fit}
    />
  );

  if (fill && !isPortrait(image)) {
    return (
      <div className={`relative h-full w-full overflow-hidden rounded-[10px] bg-surface shadow-shot sm:rounded-[16px] ${className}`}>
        {picture('object-cover object-left-top')}
      </div>
    );
  }
  if (image.kind === 'mockup') {
    return (
      <div
        className={`relative w-full overflow-hidden ${isPortrait(image) ? 'rounded-[18px]' : 'rounded-[10px] shadow-shot sm:rounded-[16px]'} ${className}`}
        style={{ aspectRatio: `${image.width} / ${image.height}` }}
      >
        {picture('object-cover')}
      </div>
    );
  }
  if (isPortrait(image)) return <PhoneFrame className={className}>{picture('object-cover object-top')}</PhoneFrame>;
  return <BrowserFrame className={className}>{picture(desktopFit(image))}</BrowserFrame>;
}

// The one ornament on a panel: a single large flat circle, a shade off the panel's own colour. Place and size it with
// `className`; it sits behind everything.
export function Disc({ className = '' }: { className?: string }) {
  return <span aria-hidden="true" className={`pointer-events-none absolute aspect-square rounded-full bg-disc ${className}`} />;
}
