import { pageMetadata } from '@/lib/site';
import PageHero from '@/components/sections/PageHero';
import ButtonLink from '@/components/ui/Button';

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
      title="News and Updates"
      text="Short news and updates on our products and client launches will be published here. There are no notes yet."
    >
      <ButtonLink href="/products">
        See Our Products
      </ButtonLink>
      <ButtonLink href="/work" ghost>
        See Client Work
      </ButtonLink>
    </PageHero>
  );
}
