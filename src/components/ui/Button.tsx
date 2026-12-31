import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

// The one button (`.btn` in src/app/globals.css): a pill with a round arrow at its end. `ghost` is the second choice
// beside a filled one. A link to another site opens in a new tab and says so.

export function Knob({ out = false }: { out?: boolean }) {
  const Icon = out ? ArrowUpRight : ArrowRight;
  return (
    <span className="knob" aria-hidden="true">
      <Icon className="h-[1.15rem] w-[1.15rem]" strokeWidth={2.6} />
    </span>
  );
}

export default function ButtonLink({
  href,
  children,
  ghost = false,
  small = false,
  external = false,
  className = '',
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  ghost?: boolean;
  small?: boolean;
  external?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  const classes = `btn ${ghost ? 'btn-ghost' : ''} ${small ? 'btn-small' : ''} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        <span className="sr-only">(opens in a new tab)</span>
        <Knob out />
      </a>
    );
  }
  return (
    <Link href={href} className={classes} onClick={onClick}>
      {children}
      <Knob />
    </Link>
  );
}
