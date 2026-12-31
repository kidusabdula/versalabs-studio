import Link from 'next/link';
import { getProducts, projectPath } from '@/content/projects';
import { STATUS_LABEL } from '@/content/labels';
import { CONTACT_EMAIL } from '@/lib/site';
import { GITHUB_KIDUS, LINKEDIN_COMPANY, LINKEDIN_KIDUS, PHONE } from '@/lib/contact-links';
import ChatButtons from '@/components/ui/ChatButtons';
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
  { label: 'Online Stores', href: '/online-stores' },
  { label: 'Websites', href: '/websites' },
  { label: 'Products', href: '/products' },
  { label: 'Client Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy', href: '/privacy' },
];

const socialLinks = [
  { label: 'VersaLabs on LinkedIn', href: LINKEDIN_COMPANY },
  { label: 'Kidus on LinkedIn', href: LINKEDIN_KIDUS },
  { label: 'GitHub', href: GITHUB_KIDUS },
];

const DIRECT = 'inline-flex min-h-7 items-center text-[1.15rem] font-bold text-accent underline decoration-2 underline-offset-[6px]';
const HEADING = 'mb-5 text-[1rem] font-bold text-fg-3';
const LINK = 'inline-flex min-h-7 items-center text-[1.15rem] font-bold tracking-[-0.015em] text-foreground underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors hover:decoration-current';

export default function Footer() {
  return (
    <footer className="tint-ink mt-[var(--big)] overflow-clip rounded-t-[var(--big)] bg-background text-foreground">
      <div className={`${CONTAINER} pt-[clamp(4rem,8vw,8rem)]`}>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="t3 max-w-[17ch]">Software for the way your business works.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ChatButtons large />
            </div>
            <ul className="mt-8 flex flex-col items-start gap-3">
              <li>
                <a href={PHONE.href} className={DIRECT}>
                  {PHONE.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className={DIRECT}>
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <nav aria-labelledby="footer-products" className="col-span-2 sm:col-span-1">
              <h2 id="footer-products" className={HEADING}>
                Products
              </h2>
              <ul className="flex flex-col gap-3">
                {productLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={`${LINK} gap-3`}>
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

        <p className="mt-16 text-[1rem] text-fg-3 md:mt-24">
          © {new Date().getFullYear()} VersaLabs Studio. Addis Ababa, Ethiopia.
        </p>
      </div>

      {/* The name across the whole width, standing on the page's last edge. */}
      <Link href="/" aria-label="VersaLabs Studio, home" className="rise group mt-6 flex items-end justify-center gap-[1.6vw] px-[var(--gutter)] md:mt-10">
        <Logo className="mb-[2.1vw] h-[11.4vw] w-auto" />
        <span aria-hidden="true" className="-mb-[3.2vw] text-[16.2vw] font-black leading-[1.02] tracking-[-0.055em] [font-stretch:112%]">
          VersaLabs
        </span>
      </Link>
    </footer>
  );
}
