// The site's movement, all of it CSS in src/app/globals.css (`.rise`, `.grow`, `.read` ...), so these are server
// components and no motion library ships to the browser. Never put `rise` or `grow` on a page's first view; that uses
// `land`, which plays once on arrival. Never wrap anything animated in overflow: hidden (use overflow: clip): a scroll
// container stops the movement inside it.

type Tag = 'div' | 'section' | 'ul' | 'ol' | 'li';

// Comes up into place as it scrolls in.
export function Reveal({ children, className = '', as: Tag = 'div' }: { children: React.ReactNode; className?: string; as?: Tag }) {
  return <Tag className={`rise ${className}`}>{children}</Tag>;
}

// A statement whose words fill in one after another as it is read down the page. Screen readers get it whole.
export function Read({ children, className = '' }: { children: string; className?: string }) {
  const words = children.split(' ');
  return (
    <p className={className}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="read block" style={{ '--n': words.length } as React.CSSProperties}>
        {words.map((word, i) => (
          <span key={i} style={{ '--i': i } as React.CSSProperties}>
            {word}{' '}
          </span>
        ))}
      </span>
    </p>
  );
}
