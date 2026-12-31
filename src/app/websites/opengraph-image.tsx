import { OFFERS } from '@/content/offers';
import { OG_SIZE, ogCard } from '@/lib/og';

const offer = OFFERS['websites'];

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = offer.title;

export default function Image() {
  return ogCard({ title: offer.heading, subtitle: offer.title, facts: 'versalabs-studio.com/websites', tint: 'mint' });
}
