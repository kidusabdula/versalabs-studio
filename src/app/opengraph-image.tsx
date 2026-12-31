import { OG_SIZE, ogCard } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'VersaLabs Studio: online stores, websites and business software in Ethiopia';

// The card for every page without one of its own (src/lib/site.ts), which is what a link shows in a chat.
export default function Image() {
  return ogCard({ title: 'Software That Runs Your Business', subtitle: 'Online stores, websites and business software, made in Addis Ababa.', facts: 'versalabs-studio.com', tint: 'cobalt' });
}
