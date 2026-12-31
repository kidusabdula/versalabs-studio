import type { ProjectCard } from '@/content/projects';
import { tintClass } from '@/content/showcase';
import ButtonLink from '@/components/ui/Button';
import ProductShot from '@/components/ui/ProductShot';
import { StatusBadge } from '@/components/ui/Badge';
import { CHIP, CONTAINER, LEAD } from '@/components/ui/styles';

function RowMedia({ product, eager }: { product: ProjectCard; eager: boolean }) {
  const { shot, phones } = product;
  const phone = phones[0];
  return (
    <div aria-hidden="true" className="tilt relative">
      {shot ? (
        <>
          <ProductShot image={shot} alt="" eager={eager} />
          {phone && (
            <div className="absolute -right-2 -bottom-10 w-[27%] lg:-right-8 lg:-bottom-16">
              <ProductShot image={phone} alt="" eager={eager} />
            </div>
          )}
        </>
      ) : (
        <div className="mx-auto w-[72%] max-w-[23rem]">
          <ProductShot image={phone} alt="" eager={eager} />
        </div>
      )}
    </div>
  );
}

// The products, each a full-width sheet of its own colour that slides over the one before: the /products page.
export function ProductRows({ products }: { products: ProjectCard[] }) {
  return (
    <ol>
      {products.map((product, i) => (
        <li
          key={product.slug}
          id={product.slug}
          className={`${tintClass(product.tint)} relative scroll-mt-[var(--header)] overflow-clip rounded-t-[var(--big)] bg-background text-foreground ${i > 0 ? '-mt-[var(--big)]' : 'mt-3 sm:mt-5'} ${i === products.length - 1 ? 'rounded-b-[var(--big)]' : ''}`}
        >
          <article
            aria-labelledby={`${product.slug}-title`}
            className={`${CONTAINER} grid items-center gap-12 pt-[clamp(3.5rem,7vw,7rem)] pb-[calc(var(--big)+clamp(4.5rem,8vw,8rem))] lg:grid-cols-2 lg:gap-[clamp(3rem,6vw,7rem)]`}
          >
            <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
              <StatusBadge status={product.status} />
              <h2 id={`${product.slug}-title`} className="t2 mt-5">
                {product.title}
              </h2>
              <p className="t4 mt-5 max-w-[30ch] text-fg-2">{product.subtitle}</p>
              <p className={`${LEAD} mt-5`}>{product.summary}</p>
              {product.scope && (
                <ul aria-label="What it covers" className="mt-7 flex flex-wrap gap-2">
                  {product.scope.map((word) => (
                    <li key={word} className={CHIP}>
                      {word}
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-7 max-w-[54ch] text-[1.0625rem] leading-[1.55] text-fg-2">{product.availability}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href={product.href}>About {product.title}</ButtonLink>
                {product.liveUrl && (
                  <ButtonLink href={product.liveUrl} external ghost>
                    Try the Live Demo
                  </ButtonLink>
                )}
                {product.site && (
                  <ButtonLink href={product.site} external ghost>
                    Product Site
                  </ButtonLink>
                )}
              </div>
            </div>
            <div className={`pr-2 pb-6 lg:pr-8 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
              <RowMedia product={product} eager={i === 0} />
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
