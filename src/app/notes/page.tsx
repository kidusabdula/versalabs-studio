import Link from 'next/link';
import { pageMetadata } from '@/lib/site';
import PageHero from '@/components/sections/PageHero';
import { BUTTON_PRIMARY, BUTTON_SECONDARY } from '@/components/ui/styles';

// Notes replaces the old "coming soon" blog. Until the first note is published it stays out of the index and the
// sitemap.
export const metadata = pageMetadata({
  title: 'Notes',
  description: 'News and updates from VersaLabs Studio.',
  path: '/notes',
  noindex: true,
});

export default function NotesPage() {
  return (
    <PageHero
      eyebrow="Notes"
      title="News and"
      accent="Updates"
      text="Short news and updates on our products and client launches will be published here. There are no notes yet."
    >
      <Link href="/products" className={BUTTON_PRIMARY}>
        See Our Products
      </Link>
      <Link href="/work" className={BUTTON_SECONDARY}>
        See Client Work
      </Link>
    </PageHero>
  );
}
