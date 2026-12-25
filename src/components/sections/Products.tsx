import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import type { ProjectCard } from '@/content/projects';
import { tintClass } from '@/content/showcase';
import ProductShot, { Disc } from '@/components/ui/ProductShot';
import { StatusBadge } from '@/components/ui/Badge';
import { BODY, BUTTON_PRIMARY, BUTTON_SECONDARY, CARD, CHIP, H2, SUBTITLE } from '@/components/ui/styles';

// A product's pictures on its own colour, filling one side of its card.
function RowMedia({ product, eager }: { product: ProjectCard; eager: boolean }) {
  const { shot, phones } = product;
  const phone = phones[0];
  return (
    <div className={`${tintClass(product.tint)} relative h-[270px] overflow-hidden bg-background sm:h-[420px] lg:h-full lg:min-h-[600px]`}>
      <Disc className="-right-[24%] -bottom-[36%] w-[100%]" />
      {shot ? (
        <>
          <div className={`absolute top-[12%] -bottom-6 left-[8%] ${phone ? 'right-[16%]' : 'right-[8%]'}`}>
            <ProductShot image={shot} alt="" eager={eager} fill />
          </div>
          {phone && (
            <div className="absolute top-[34%] right-[8%] w-[30%] max-w-[210px]">
              <ProductShot image={phone} alt="" eager={eager} />
            </div>
          )}
        </>
      ) : (
        phone && (
          <div className="absolute top-[9%] left-1/2 w-[58%] max-w-[340px] -translate-x-1/2">
            <ProductShot image={phone} alt="" eager={eager} />
          </div>
        )
      )}
    </div>
  );
}

// The products one to a card, picture and words side by side, alternating: the /products page.
export function ProductRows({ products }: { products: ProjectCard[] }) {
  return (
    <ol className="flex flex-col gap-3 sm:gap-5">
      {products.map((product, i) => (
        <li key={product.slug} id={product.slug} className="scroll-mt-24">
          <article aria-labelledby={`${product.slug}-title`} className={`${CARD} grid overflow-hidden lg:grid-cols-2 lg:rounded-[40px]`}>
            <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
              <RowMedia product={product} eager={i === 0} />
            </div>
            <div className={`flex flex-col justify-center px-6 py-10 sm:px-10 md:py-14 lg:px-14 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
              <StatusBadge status={product.status} />
              <h2 id={`${product.slug}-title`} className={`${H2} mt-5`}>
                {product.title}
              </h2>
              <p className={`${SUBTITLE} mt-3`}>{product.subtitle}</p>
              <p className={`${BODY} mt-5 text-[17px]`}>{product.summary}</p>
              {product.scope && (
                <ul aria-label="What it covers" className="mt-6 flex flex-wrap gap-2">
                  {product.scope.map((word) => (
                    <li key={word} className={CHIP}>
                      {word}
                    </li>
                  ))}
                </ul>
              )}
              <p className={`${BODY} mt-6`}>{product.availability}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={product.href} className={BUTTON_PRIMARY}>
                  About {product.title}
                  <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                </Link>
                {product.liveUrl && (
                  <a href={product.liveUrl} target="_blank" rel="noopener noreferrer" className={BUTTON_SECONDARY}>
                    Try the Live Demo
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
                {product.site && (
                  <a href={product.site} target="_blank" rel="noopener noreferrer" className={BUTTON_SECONDARY}>
                    Product Site
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
