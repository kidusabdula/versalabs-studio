'use client';

import { useState } from 'react';
import ImageLightbox from '@/components/ui/ImageLightbox';
import ProductShot from '@/components/ui/ProductShot';
import { Knob } from '@/components/ui/Button';
import type { GalleryImage } from '@/content/schema';
import { isPortrait } from '@/lib/shots';
import MediaCredit from './MediaCredit';

// A project's screens, and phones already cut out of a picture. Each opens in a full-size viewer.

// How many of each kind show before "Show All": a project with only phone pictures shows two rows of them.
const INITIAL_DESKTOP = 4;
const INITIAL_PHONE = 4;
const INITIAL_PHONE_ONLY = 8;

function Shot({ image, sizes, onOpen }: { image: GalleryImage; sizes: string; onOpen: () => void }) {
  return (
    <figure>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View full size: ${image.alt}`}
        className="block w-full cursor-zoom-in rounded-[18px] text-left transition-transform duration-500 ease-[var(--spring)] hover:-rotate-1 hover:scale-[1.025]"
      >
        <ProductShot image={image} alt="" sizes={sizes} />
      </button>
      <figcaption className="mt-4 text-[15px] leading-[1.5] text-fg-3">
        {image.alt}
        {image.credit && <MediaCredit credit={image.credit} className="mt-1 block" />}
      </figcaption>
    </figure>
  );
}

// Desktop screenshots two to a row, the first one across both columns when there is an odd number. Phones three or four
// to a row, whichever fills it; fewer than three stand together on a panel, so a single phone doesn't sit alone beside an
// empty row.
export function ScreenGallery({ images, title }: { images: GalleryImage[]; title: string }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  if (images.length === 0) return null;

  const desktop = images.filter((image) => !isPortrait(image));
  const phone = images.filter((image) => isPortrait(image));
  // The viewer steps through the screenshots in the order they appear.
  const ordered = [...desktop, ...phone];
  const shownDesktop = showAll ? desktop : desktop.slice(0, INITIAL_DESKTOP);
  const shownPhone = showAll ? phone : phone.slice(0, desktop.length > 0 ? INITIAL_PHONE : INITIAL_PHONE_ONLY);
  const hidden = ordered.length - shownDesktop.length - shownPhone.length;
  const openAt = (image: GalleryImage) => {
    setIndex(ordered.indexOf(image));
    setOpen(true);
  };

  return (
    <div>
      {shownDesktop.length > 0 && (
        <ul className="grid gap-x-5 gap-y-12 md:grid-cols-2">
          {shownDesktop.map((image, i) => (
            <li key={image.src} className={`grow ${i === 0 && shownDesktop.length % 2 === 1 ? 'md:col-span-2' : ''}`}>
              <Shot image={image} sizes="(max-width: 768px) calc(100vw - 40px), 590px" onOpen={() => openAt(image)} />
            </li>
          ))}
        </ul>
      )}
      {shownPhone.length > 0 && (
        <ul
          className={`${shownDesktop.length > 0 ? 'mt-14' : ''} ${
            shownPhone.length < 3
              ? 'flex justify-center gap-5 rounded-[var(--big)] bg-surface px-5 py-10 sm:gap-14 md:py-16'
              : `grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 lg:gap-x-8 ${shownPhone.length % 3 === 0 ? '' : 'lg:grid-cols-4'}`
          }`}
        >
          {shownPhone.map((image) => (
            <li key={image.src} className={shownPhone.length < 3 ? 'w-full max-w-[280px]' : 'grow'}>
              <Shot image={image} sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 400px" onOpen={() => openAt(image)} />
            </li>
          ))}
        </ul>
      )}
      {hidden > 0 && (
        <div className="mt-12 text-center">
          <button type="button" onClick={() => setShowAll(true)} className="btn">
            Show All {images.length} {images.every((image) => image.kind === 'screen') ? 'Screenshots' : 'Pictures'}
            <Knob />
          </button>
        </div>
      )}
      <ImageLightbox
        images={ordered}
        currentIndex={index}
        isOpen={open}
        onClose={() => setOpen(false)}
        onNavigate={setIndex}
        title={title}
      />
    </div>
  );
}
