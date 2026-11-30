import {useEffect, useState} from 'react';
import {Link} from 'react-router';

import {DemoProductCard} from '~/components/DemoProductCard';
import {DEMO_PRODUCTS, getDemoProduct} from '~/lib/demo-products';
import {envContext} from '~/lib/env';
import {formatPrice} from '~/lib/money';
import {shouldUseMockShop} from '~/lib/shop';
import {shopifyImageUrl} from '~/lib/shopify-image';

import type {Route} from './+types/products.demo.$handle';

export function meta({loaderData}: Route.MetaArgs) {
  const product = loaderData?.product;
  return [
    {title: product ? `${product.title} · Sample` : 'Sample product'},
    {
      name: 'description',
      content: product?.description ?? 'Sample product preview.',
    },
  ];
}

export function loader({context, params}: Route.LoaderArgs) {
  const env = context.get(envContext);
  const product = params.handle ? getDemoProduct(params.handle) : undefined;

  if (!product || env.SHOW_DEMO_PRODUCTS === '0' || shouldUseMockShop(env)) {
    throw new Response('Not Found', {status: 404});
  }

  return {product};
}

function DemoProductInfo({product}: {product: (typeof DEMO_PRODUCTS)[number]}) {
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >(() =>
    Object.fromEntries(
      product.options.map((option) => [option.name, option.values[0] ?? '']),
    ),
  );

  useEffect(() => {
    setSelectedOptions(
      Object.fromEntries(
        product.options.map((option) => [option.name, option.values[0] ?? '']),
      ),
    );
  }, [product]);

  return (
    <div className="flex flex-col gap-6 md:sticky md:top-8 md:self-start">
      <div className="pt-2 md:pt-8">
        <p className="type-body-sm text-on-surface-secondary mb-4 tracking-wide uppercase">
          {product.vendor} · Sample product
        </p>
        <h1 className="type-display text-on-surface">{product.title}</h1>
        <p className="text-on-surface mt-4 text-lg font-medium">
          {formatPrice(product.price)}
        </p>
      </div>

      <p className="type-body-sm text-on-surface-secondary leading-relaxed">
        {product.description}
      </p>

      <div className="space-y-5">
        {product.options.map((option) => (
          <fieldset key={option.name} className="space-y-2">
            <legend className="text-on-surface text-sm font-medium">
              {option.name}: {selectedOptions[option.name]}
            </legend>
            <div className="flex flex-wrap gap-2">
              {option.values.map((value) => {
                const selected = selectedOptions[option.name] === value;
                return (
                  <button
                    key={value}
                    type="button"
                    className={`option-pill ${selected ? 'is-selected' : ''}`}
                    aria-pressed={selected}
                    onClick={() =>
                      setSelectedOptions((current) => ({
                        ...current,
                        [option.name]: value,
                      }))
                    }
                  >
                    {value}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="border-border bg-surface-secondary rounded-card border p-4">
        <p className="text-on-surface text-sm font-medium">
          Sample product preview
        </p>
        <p className="text-on-surface-secondary mt-1 text-sm leading-relaxed">
          This item is for storefront presentation only. Add a real product in
          Shopify to enable inventory, cart, and checkout.
        </p>
      </div>

      <details className="group border-border border-t border-b" open>
        <summary className="marker-hidden text-on-surface hover:text-on-surface-secondary flex cursor-pointer items-center justify-between px-1 py-4 text-sm font-medium">
          <span>Product details</span>
          <span
            className="ms-4 size-4 shrink-0 group-open:rotate-180 motion-safe:transition-transform motion-safe:duration-200"
            aria-hidden="true"
          >
            <img src="/icons/icon-chevron-down.svg" alt="" className="size-4" />
          </span>
        </summary>
        <dl className="grid gap-3 px-1 pb-4 text-sm sm:grid-cols-[auto_1fr]">
          {product.details.map((detail) => (
            <div key={detail.label} className="contents">
              <dt className="text-on-surface font-medium">{detail.label}</dt>
              <dd className="text-on-surface-secondary">{detail.value}</dd>
            </div>
          ))}
        </dl>
      </details>

      <Link
        to="/collections"
        className="focus-visible:outline-accent inline-flex min-h-touch-target items-center text-sm font-medium underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Continue browsing
      </Link>
    </div>
  );
}

function RelatedDemoProducts({currentHandle}: {currentHandle: string}) {
  const relatedProducts = DEMO_PRODUCTS.filter(
    (product) => product.handle !== currentHandle,
  ).slice(0, 3);

  return (
    <section className="max-w-page px-margin mx-auto w-full py-12">
      <h2 className="type-heading-xl mb-6">More sample products</h2>
      <ul className="grid grid-cols-1 gap-x-1 gap-y-10 md:grid-cols-3">
        {relatedProducts.map((product) => (
          <li key={product.id}>
            <DemoProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function DemoProductRoute({loaderData}: Route.ComponentProps) {
  if (!loaderData) return null;
  const {product} = loaderData;

  return (
    <main className="flex-1" id="main-content" tabIndex={-1}>
      <nav
        className="max-w-page px-margin mx-auto w-full py-5 text-sm"
        aria-label="Breadcrumb"
      >
        <ol className="text-on-surface-secondary flex items-center gap-2">
          <li>
            <Link
              to="/"
              className="hover:text-on-surface underline-offset-4 hover:underline"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-on-surface">
            {product.title}
          </li>
        </ol>
      </nav>

      <section className="max-w-page px-margin mx-auto grid w-full grid-cols-1 gap-6 pb-12 md:grid-cols-2 md:gap-12">
        <div className="rounded-card bg-surface-secondary overflow-hidden">
          <img
            src={shopifyImageUrl(product.image.url, {
              width: 1400,
              height: 1400,
            })}
            alt={product.image.altText ?? product.title}
            className="aspect-square h-full w-full object-cover"
            fetchPriority="high"
          />
        </div>
        <DemoProductInfo product={product} />
      </section>

      <RelatedDemoProducts currentHandle={product.handle} />
    </main>
  );
}
