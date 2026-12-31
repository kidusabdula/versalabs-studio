'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import ButtonLink from '@/components/ui/Button';
import ChatButtons from '@/components/ui/ChatButtons';
import { CONTAINER, ICON_BUTTON } from '@/components/ui/styles';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

// The offer we lead with (Kidus, 2026-12-31), then the products, the proof and what else we build.
const NAV_LINKS = [
  { href: '/online-stores', label: 'Online Stores' },
  { href: '/products', label: 'Products' },
  { href: '/work', label: 'Client Work' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

// A solid bar across the page that stays while it scrolls. Below lg the links open as a full screen of large rows,
// which closes on Escape, on a link and on navigation, and holds the page still while it is open.
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- a new page closes the menu
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 64rem)');
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
        bar.current?.querySelector<HTMLButtonElement>('[aria-controls="mobile-menu"]')?.focus();
      }
      if (event.key !== 'Tab') return;
      // Tab goes round the bar and the open menu, never to the page behind them.
      const stops = [...(bar.current?.querySelectorAll<HTMLElement>('a[href], button') ?? [])].filter((el) => el.offsetParent !== null);
      const last = stops.at(-1);
      if (event.shiftKey && document.activeElement === stops[0]) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        stops[0].focus();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    desktop.addEventListener('change', close);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <header ref={bar} className="tint-ink sticky top-0 z-50 h-[var(--header)] bg-background text-foreground">
      <nav aria-label="Main" className={`${CONTAINER} flex h-full items-center justify-between gap-4`}>
        <Link href="/" className="flex items-center gap-3 rounded-full" aria-label="VersaLabs Studio, home">
          <Logo className="h-6 w-auto" />
          <span className="text-[1.15rem] font-extrabold tracking-[-0.03em] [font-stretch:112%]">VersaLabs Studio</span>
        </Link>

        <ul className="hidden h-full items-center gap-5 whitespace-nowrap lg:flex xl:gap-9">
          {/* Contact waits for a wide screen: Start a Project beside it opens the same page. */}
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href} className={`h-full ${href === '/contact' ? 'max-xl:hidden' : ''}`}>
              <Link
                href={href}
                aria-current={isActive(href) ? 'page' : undefined}
                className={`relative flex h-full items-center text-[1.0625rem] font-semibold tracking-[-0.012em] after:absolute after:inset-x-0 after:bottom-0 after:h-[4px] after:origin-left after:bg-btn after:transition-transform after:duration-300 ${
                  isActive(href) ? 'text-foreground after:scale-x-100' : 'text-fg-2 after:scale-x-0 hover:text-foreground hover:after:scale-x-100'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-3">
          <ThemeToggle />
          <ButtonLink href="/contact" small className="max-sm:!hidden">
            Start a Project
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`${ICON_BUTTON} -mr-2 lg:hidden`}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M3.5 8.5h17M3.5 15.5h17" />}
            </svg>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-var(--header))] overflow-y-auto bg-background px-[var(--gutter)] pb-8 lg:hidden"
      >
        <ul>
          {NAV_LINKS.map(({ href, label }, i) => (
            <li key={href} className="border-b-2 border-line">
              <Link
                href={href}
                aria-current={isActive(href) ? 'page' : undefined}
                onClick={() => setOpen(false)}
                className={`t2 drop flex min-h-[5.4rem] items-center ${isActive(href) ? '!text-accent' : ''}`}
                style={{ '--d': `${i * 50}ms` } as React.CSSProperties}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href="/contact" onClick={() => setOpen(false)} className="mt-8 w-full !justify-between">
          Start a Project
        </ButtonLink>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <ChatButtons className="!justify-between" />
        </div>
      </div>
    </header>
  );
}
