import BrandIcon from '@/components/ui/BrandIcon';
import { telegramLink, whatsappLink } from '@/lib/contact-links';

// The two quickest ways to reach us, in the colours people know them by on every sheet. `about` names what the visitor
// is looking at and starts the message for them; `large` is for the places whose whole point is getting in touch.
export default function ChatButtons({ about, large = false, className = '' }: { about?: string; large?: boolean; className?: string }) {
  const size = large ? 'btn-large max-sm:w-full max-sm:!justify-between' : '';
  return (
    <>
      <a href={whatsappLink(about)} target="_blank" rel="noopener noreferrer" className={`btn btn-whatsapp ${size} ${className}`}>
        WhatsApp
        <span className="sr-only">(opens in a new tab)</span>
        <span className="knob" aria-hidden="true">
          <BrandIcon name="whatsapp" className="h-[1.4rem] w-[1.4rem]" />
        </span>
      </a>
      <a href={telegramLink(about)} target="_blank" rel="noopener noreferrer" className={`btn btn-telegram ${size} ${className}`}>
        Telegram
        <span className="sr-only">(opens in a new tab)</span>
        <span className="knob" aria-hidden="true">
          <BrandIcon name="telegram" className="h-[1.4rem] w-[1.4rem]" />
        </span>
      </a>
    </>
  );
}
