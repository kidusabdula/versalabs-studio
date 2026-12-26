import CallToAction from '@/components/sections/CallToAction';
import { ProductRows } from '@/components/sections/Products';
import PageHero from '@/components/sections/PageHero';
import { StatusDot } from '@/components/ui/Badge';
import { CONTAINER } from '@/components/ui/styles';
import { getProducts, toCard } from '@/content/projects';
import { pageMetadata } from '@/lib/site';

const products = getProducts().map(toCard);
const names = products.map((product) => product.title);

export const metadata = pageMetadata({
  title: 'Products',
  description: `Business software from VersaLabs Studio: ${names.slice(0, -1).join(', ')} and ${names.at(-1)}. Each one says whether it is in production or coming soon.`,
  path: '/products',
});

// Every product, one to a row, in the site's product order. The heading and intro render on the server with no
// entrance animation; the first product's picture is fetched first.
export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Our"
        accent="Products"
        text="Business software we make and keep improving, each set up for the business that uses it. There's no online sign-up: we arrange each one with you directly."
        aside={
          <ul aria-label="Jump to a product" className="flex flex-wrap gap-2 lg:justify-end">
            {products.map((product) => (
              <li key={product.slug}>
                <a
                  href={`#${product.slug}`}
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-wash px-4 text-[16px] font-medium text-foreground transition-colors hover:bg-btn hover:text-btn-fg"
                >
                  <StatusDot status={product.status} />
                  {product.title}
                </a>
              </li>
            ))}
          </ul>
        }
      />

      <section aria-label="All products" className={`${CONTAINER} pt-3 sm:pt-5`}>
        <ProductRows products={products} />
      </section>

      <CallToAction
        show="safeframe"
        title="Want to See One Running?"
        text="Ask for a walkthrough of a product, or tell us what you would change to fit how your business works."
        secondary={{ href: '/work', label: 'See Client Work' }}
      />
    </>
  );
}
