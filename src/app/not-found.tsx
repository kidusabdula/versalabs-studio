import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import ButtonLink from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: true },
};

// Every unknown URL, and every project slug that isn't public (dynamicParams is off), lands here with a 404.
export default function NotFound() {
  return (
    <PageHero
      title="Page Not Found"
      text="This page doesn't exist, or it has moved. Our products and client work are a click away."
    >
      <ButtonLink href="/products">
        See Our Products
      </ButtonLink>
      <ButtonLink href="/" ghost>
        Go to the Home Page
      </ButtonLink>
    </PageHero>
  );
}
