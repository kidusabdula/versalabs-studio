'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { ICON_BUTTON } from '@/components/ui/styles';

// The light and dark switch. Light is the default; a choice is kept in localStorage under "theme" and applied before
// the first paint by THEME_SCRIPT in src/app/layout.tsx, so a dark page never flashes light. Both icons are in the
// HTML and CSS shows the right one, so the server render matches whatever the script chose.
export const THEME_KEY = 'theme';

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the theme is only readable in the browser
    setDark(document.documentElement.dataset.theme === 'dark');
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    try {
      localStorage.setItem(THEME_KEY, next ? 'dark' : 'light');
    } catch {
      // Storage blocked (a private window, say): the switch still works for this page view.
    }
  };

  return (
    <button type="button" onClick={toggle} aria-pressed={dark} aria-label="Dark theme" title="Dark theme" className={`${ICON_BUTTON} ${className}`}>
      <Sun className="hidden h-[18px] w-[18px] dark:block" aria-hidden="true" />
      <Moon className="h-[18px] w-[18px] dark:hidden" aria-hidden="true" />
    </button>
  );
}
