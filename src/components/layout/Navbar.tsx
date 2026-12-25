'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BUTTON_PRIMARY, BUTTON_PRIMARY_SMALL, CONTAINER, ICON_BUTTON } from '@/components/ui/styles';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

// Products first, then the proof, then what we build to order.
const NAV_LINKS = [
  { href: '/products', label: 'Products' },
  { href: '/work', label: 'Client Work' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

// A white pill that floats over the page as it scrolls. It sits in the page flow, so pages start right below it
// without padding for a fixed header. Below lg the links fold into a card that closes on Escape, on a link and on
// navigation. The header itself ignores the pointer, so the page beside the pill stays clickable.
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- a new page closes the menu
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="pointer-events-none sticky top-3 z-50 mt-3">
      <div className={`${CONTAINER} relative`}>
        <nav
          aria-label="Main"
          className="pointer-events-auto flex h-16 items-center justify-between gap-4 rounded-full bg-surface pr-3 pl-6 shadow-card"
        >
          <Link href="/" className="flex items-center gap-2.5 rounded-full" aria-label="VersaLabs Studio, home">
            <Logo className="h-[22px] w-auto" />
            <span className="font-display text-[18px] font-semibold tracking-[-0.02em] text-foreground">VersaLabs Studio</span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive(href) ? 'page' : undefined}
                  className={`inline-flex h-10 items-center rounded-full px-4 text-[16px] font-medium transition-colors ${
                    isActive(href) ? 'bg-wash text-foreground' : 'text-fg-3 hover:text-foreground'
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/contact" className={`${BUTTON_PRIMARY_SMALL} max-sm:hidden`}>
              Start a Project
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={`${ICON_BUTTON} lg:hidden`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M5 8.5h14M5 15.5h14" />}
              </svg>
            </button>
          </div>
        </nav>

        <div id="mobile-menu" hidden={!open} className="pointer-events-auto absolute inset-x-3 top-full mt-2 rounded-[28px] bg-surface p-3 shadow-shot sm:inset-x-5 lg:hidden">
          <ul>
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive(href) ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-14 items-center rounded-[18px] px-4 font-display text-[24px] font-semibold tracking-[-0.03em] text-foreground ${isActive(href) ? 'bg-wash' : ''}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" onClick={() => setOpen(false)} className={`${BUTTON_PRIMARY} mt-3 w-full`}>
            Start a Project
          </Link>
        </div>
      </div>
    </header>
  );
}
