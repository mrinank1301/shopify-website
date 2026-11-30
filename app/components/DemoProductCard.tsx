import type {DemoProduct} from '~/lib/demo-products';

export function DemoProductCard({product}: {product: DemoProduct}) {
  return (
    <article
      className="group card flex flex-col gap-2"
      aria-label={`${product.title}, demo item not for sale`}
      data-testid="demo-product-card"
    >
      <div className="rounded-card bg-surface-secondary relative aspect-square overflow-hidden">
        <img
          src={product.image.url}
          alt={product.image.altText ?? product.title}
          className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.04]"
          loading="lazy"
        />
        <span className="badge-sale absolute start-2 top-2 inline-flex items-center rounded-full font-medium">
          Demo
        </span>
      </div>
      <div className="flex flex-col gap-0.5 text-left">
        <h3 className="type-body-sm text-on-surface line-clamp-2 font-medium">
          {product.title}
        </h3>
        <p className="text-on-surface-secondary text-xs">
          Preview only · not for sale
        </p>
      </div>
    </article>
  );
}
