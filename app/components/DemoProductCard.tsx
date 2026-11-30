import type {DemoProduct} from '~/lib/demo-products';
import {formatPrice} from '~/lib/money';
import {shopifyImageUrl} from '~/lib/shopify-image';
import {Link} from 'react-router';

export function DemoProductCard({product}: {product: DemoProduct}) {
  return (
    <article
      className="group card flex flex-col gap-2"
      aria-label={`${product.title}, demo item not for sale`}
      data-testid="demo-product-card"
    >
      <Link
        to={`/products/demo/${product.handle}`}
        className="rounded-card bg-surface-secondary relative block aspect-square overflow-hidden"
        aria-label={`View ${product.title} sample product details`}
      >
        <img
          src={shopifyImageUrl(product.image.url, {width: 720, height: 720})}
          alt={product.image.altText ?? product.title}
          className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.04]"
          loading="lazy"
        />
        <span className="badge-sale absolute start-2 top-2 inline-flex items-center rounded-full font-medium">
          Demo
        </span>
      </Link>
      <div className="flex flex-col gap-0.5 text-left">
        <h3 className="type-body-sm text-on-surface line-clamp-2 font-medium">
          <Link
            to={`/products/demo/${product.handle}`}
            className="card-link text-on-surface"
          >
            {product.title}
          </Link>
        </h3>
        <p className="text-on-surface font-medium">
          {formatPrice(product.price)}
        </p>
        <p className="text-on-surface-secondary text-xs">Store preview</p>
      </div>
    </article>
  );
}
