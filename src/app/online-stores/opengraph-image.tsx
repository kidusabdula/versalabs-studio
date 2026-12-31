import { OFFERS } from '@/content/offers';
import { OG_SIZE, ogCard } from '@/lib/og';

const offer = OFFERS['online-stores'];

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = offer.title;

export default function Image() {
  return ogCard({ title: offer.heading, subtitle: offer.title, facts: 'versalabs-studio.com/online-stores', tint: 'citron' });
}
