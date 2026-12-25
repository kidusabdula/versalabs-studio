import Link from 'next/link';
import type { Metadata } from 'next';
import PageHero from '@/components/sections/PageHero';
import { BUTTON_PRIMARY, BUTTON_SECONDARY } from '@/components/ui/styles';

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: true },
};

// Every unknown URL, and every project slug that isn't public (dynamicParams is off), lands here with a 404.
export default function NotFound() {
  return (
    <PageHero
      eyebrow="Error 404"
      title="Page"
      accent="Not Found"
      text="This page doesn't exist, or it has moved. Our products and client work are a click away."
    >
      <Link href="/products" className={BUTTON_PRIMARY}>
        See Our Products
      </Link>
      <Link href="/" className={BUTTON_SECONDARY}>
        Go to the Home Page
      </Link>
    </PageHero>
  );
}
