export type DemoProduct = {
  id: string;
  title: string;
  image: {url: string; altText: string | null};
};

// Visual-only examples from Shopify's public demostore mock catalog. They
// have no live product route, variant, inventory, or checkout behavior.
export const DEMO_PRODUCTS: readonly DemoProduct[] = [
  {
    id: 'demo-slides',
    title: 'Slides',
    image: {
      url: 'https://cdn.shopify.com/mock-shop-production-media/_seeds/demostore/2b6e548b7deeed36367218be099c91d2366145fdac845fa32455c6ee502cdaea.jpg',
      altText: 'Demo slides',
    },
  },
  {
    id: 'demo-sweatpants',
    title: 'Sweatpants',
    image: {
      url: 'https://cdn.shopify.com/mock-shop-production-media/_seeds/demostore/e4fe192f0e86ffc74d3b906f754119d4b5f4432cf01120d090ab7eb5182e8897.jpg',
      altText: 'Demo sweatpants',
    },
  },
  {
    id: 'demo-t-shirt',
    title: "Men's T-shirt",
    image: {
      url: 'https://cdn.shopify.com/mock-shop-production-media/_seeds/demostore/c99af4de567f8baafab47fa2d5267d83a997f9082892f01d7145c0eaa5403832.jpg',
      altText: "Demo men's T-shirt",
    },
  },
  {
    id: 'demo-hoodie',
    title: 'Hoodie',
    image: {
      url: 'https://cdn.shopify.com/mock-shop-production-media/_seeds/demostore/3d4d46da1bdbda2bf52f92987e6d4108770eb0a8f233f63a279849fce731f5af.jpg',
      altText: 'Demo hoodie',
    },
  },
];
