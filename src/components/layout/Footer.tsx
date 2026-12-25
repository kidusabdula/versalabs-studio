import Link from 'next/link';
import { getProducts, projectPath } from '@/content/projects';
import { STATUS_LABEL } from '@/content/labels';
import { CONTACT_EMAIL } from '@/lib/site';
import { StatusDot } from '@/components/ui/Badge';
import { CONTAINER } from '@/components/ui/styles';
import Logo from './Logo';

// Every product, in the site's product order, each with its status dot. A hidden product drops out on its own.
const productLinks = getProducts().map((product) => ({
  label: product.title,
  href: projectPath(product),
  status: product.status,
}));

const companyLinks = [
  { label: 'Products', href: '/products' },
  { label: 'Client Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy', href: '/privacy' },
];

const socialLinks = [
  { label: 'LinkedIn', href: 'https://linkedin.com/company/versalabs-studio' },
  { label: 'Telegram', href: 'https://t.me/kidusabdula' },
];

const HEADING = 'mb-4 text-[15px] font-medium text-fg-4';
const LINK = 'inline-flex min-h-6 items-center text-[17px] text-foreground transition-colors hover:text-accent';

export default function Footer() {
  return (
    <footer className="ink mt-20 rounded-t-[28px] bg-background text-foreground md:mt-28 lg:rounded-t-[40px]">
      <div className={`${CONTAINER} pt-16 pb-8 md:pt-24`}>
        <div className="grid gap-14 px-3 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 rounded-full" aria-label="VersaLabs Studio, home">
              <Logo className="h-9 w-auto" />
              <span className="font-display text-[28px] font-semibold tracking-[-0.035em] text-foreground">VersaLabs Studio</span>
            </Link>
            <p className="mt-6 max-w-[34ch] text-[18px] leading-[1.5] text-fg-2">
              Business software products, and custom software built for companies in Ethiopia and abroad. From Addis
              Ababa.
            </p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-6 inline-block text-[18px] font-semibold text-accent hover:underline hover:underline-offset-4">
              {CONTACT_EMAIL}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <nav aria-labelledby="footer-products" className="col-span-2 sm:col-span-1">
              <h2 id="footer-products" className={HEADING}>
                Products
              </h2>
              <ul className="flex flex-col gap-3">
                {productLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={`${LINK} gap-2.5`}>
                      <StatusDot status={link.status} />
                      {link.label}
                      <span className="sr-only">({STATUS_LABEL[link.status]})</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-labelledby="footer-company">
              <h2 id="footer-company" className={HEADING}>
                Company
              </h2>
              <ul className="flex flex-col gap-3">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={LINK}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className={HEADING}>Connect</h2>
              <ul className="flex flex-col gap-3">
                {socialLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                      {link.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-16 border-t border-line px-3 pt-6 text-[15px] text-fg-3 md:mt-24 lg:mx-10 lg:px-0">
          © {new Date().getFullYear()} VersaLabs Studio. Addis Ababa, Ethiopia.
        </p>
      </div>
    </footer>
  );
}
