import { OG_SIZE, ogCard } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'VersaLabs Studio: business software products and custom systems';

// The card for every page without one of its own (src/lib/site.ts), which is what a link shows in a chat.
export default function Image() {
  return ogCard({ title: 'Software That Runs Your Business', subtitle: 'Our own products, and custom systems built for you. Made in Addis Ababa.', facts: 'versalabs-studio.com', tint: 'cobalt' });
}
