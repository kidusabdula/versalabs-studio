// The VersaLabs mark (brand kit brand-2026-12, 6 Dec 2026): a folded V of three facets, cropped to its own box. Inline,
// so it paints with the HTML (no image request in the first view). Its colours come from --logo-1/2/3 in
// src/app/globals.css: the on-light set on the page, the on-dark set in the dark theme and on ink panels. Decorative:
// the wordmark beside it, or the link's label, names it.
export default function Logo({ className = 'h-6 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="14 18 72 66" className={className} aria-hidden="true" focusable="false">
      <polygon points="14,18 36,18 50,43.67 50,84" fill="var(--logo-1)" />
      <polygon points="64,18 86,18 50,84 50,43.67" fill="var(--logo-2)" />
      <polygon points="50,43.67 57,30.84 50,59.67" fill="var(--logo-3)" />
    </svg>
  );
}
