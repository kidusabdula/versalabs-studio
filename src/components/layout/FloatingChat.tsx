'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import BrandIcon from '@/components/ui/BrandIcon';
import { telegramLink, whatsappLink } from '@/lib/contact-links';

const BUTTON = 'flex h-14 w-14 items-center justify-center rounded-full transition-transform duration-300 ease-[var(--spring)] hover:scale-110 active:scale-95';

// WhatsApp and Telegram in the corner of every page. They step aside while the page's own chat buttons are on screen, so
// the same two are never shown on top of each other. Not on /contact, where they would cover the form.
export default function FloatingChat() {
  const pathname = usePathname();
  const [aside, setAside] = useState(false);

  useEffect(() => {
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) onScreen.add(target);
        else onScreen.delete(target);
      }
      setAside(onScreen.size > 0);
    });
    document.querySelectorAll('main .btn-whatsapp, main .btn-telegram, footer .btn-whatsapp, footer .btn-telegram').forEach((button) => observer.observe(button));
    return () => observer.disconnect();
  }, [pathname]);

  if (pathname === '/contact') return null;
  return (
    <aside aria-label="Chat with us" className={`fixed right-4 bottom-4 z-40 flex flex-col gap-2.5 transition-[opacity,visibility] duration-200 sm:right-6 sm:bottom-6 ${aside ? 'invisible opacity-0' : ''}`}>
      <a href={telegramLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on Telegram (opens in a new tab)" className={`${BUTTON} chat-telegram`}>
        <BrandIcon name="telegram" className="h-7 w-7" />
      </a>
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp (opens in a new tab)" className={`${BUTTON} chat-whatsapp`}>
        <BrandIcon name="whatsapp" className="h-7 w-7" />
      </a>
    </aside>
  );
}
