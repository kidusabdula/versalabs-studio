import OfferPage from '@/components/sections/OfferPage';
import { OFFERS } from '@/content/offers';
import { pageMetadata } from '@/lib/site';

const offer = OFFERS['websites'];

export const metadata = pageMetadata({ title: offer.title, description: offer.description, path: offer.path, generatedImage: true });

export default function Page() {
  return <OfferPage offer={offer} />;
}
