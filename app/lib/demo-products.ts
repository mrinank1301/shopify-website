export type DemoProduct = {
  id: string;
  handle: string;
  title: string;
  vendor: string;
  image: {url: string; altText: string | null};
  price: {amount: string; currencyCode: string};
  description: string;
  options: readonly {name: string; values: readonly string[]}[];
  details: readonly {label: string; value: string}[];
};

// Fictional products for storefront previews. They have presentation data and
// option selectors, but no Shopify variant IDs, inventory, or checkout action.
export const DEMO_PRODUCTS: readonly DemoProduct[] = [
  {
    id: 'demo-slides',
    handle: 'demo-slides',
    title: 'Everyday Slides',
    vendor: 'NORTHLINE',
    image: {
      url: 'https://cdn.shopify.com/mock-shop-production-media/_seeds/demostore/2b6e548b7deeed36367218be099c91d2366145fdac845fa32455c6ee502cdaea.jpg',
      altText: 'Sample image of everyday slides',
    },
    price: {amount: '48.00', currencyCode: 'USD'},
    description:
      'An easy, lightweight slide for slow mornings and the walk back from the water. The simple shape slips into your everyday rotation and packs flat for a weekend away.',
    options: [{name: 'Size', values: ['7', '8', '9', '10', '11', '12']}],
    details: [
      {label: 'Material', value: 'Lightweight molded foam'},
      {label: 'Fit', value: 'Relaxed fit; choose your usual size'},
      {label: 'Care', value: 'Wipe clean with a damp cloth'},
    ],
  },
  {
    id: 'demo-sweatpants',
    handle: 'demo-sweatpants',
    title: 'Relaxed Sweatpant',
    vendor: 'NORTHLINE',
    image: {
      url: 'https://cdn.shopify.com/mock-shop-production-media/_seeds/demostore/e4fe192f0e86ffc74d3b906f754119d4b5f4432cf01120d090ab7eb5182e8897.jpg',
      altText: 'Sample image of relaxed sweatpants',
    },
    price: {amount: '88.00', currencyCode: 'USD'},
    description:
      'Soft, brushed-back fleece and a comfortable straight leg make this an everyday layer for home and travel. A drawcord waist lets you fine-tune the fit without adding bulk.',
    options: [
      {name: 'Size', values: ['XS', 'S', 'M', 'L', 'XL']},
      {name: 'Color', values: ['Heather Grey', 'Deep Olive']},
    ],
    details: [
      {label: 'Material', value: 'Cotton blend brushed fleece'},
      {label: 'Fit', value: 'Relaxed through the seat and leg'},
      {label: 'Care', value: 'Machine wash cold; tumble dry low'},
    ],
  },
  {
    id: 'demo-t-shirt',
    handle: 'demo-t-shirt',
    title: 'Everyday Cotton Tee',
    vendor: 'NORTHLINE',
    image: {
      url: 'https://cdn.shopify.com/mock-shop-production-media/_seeds/demostore/c99af4de567f8baafab47fa2d5267d83a997f9082892f01d7145c0eaa5403832.jpg',
      altText: 'Sample image of an everyday cotton T-shirt',
    },
    price: {amount: '42.00', currencyCode: 'USD'},
    description:
      'A dependable cotton tee with a clean neckline and a little room through the body. Wear it on its own or as a soft base layer under an overshirt.',
    options: [
      {name: 'Size', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL']},
      {name: 'Color', values: ['Natural', 'Washed Black']},
    ],
    details: [
      {label: 'Material', value: 'Midweight cotton jersey'},
      {label: 'Fit', value: 'Classic fit'},
      {label: 'Care', value: 'Machine wash cold with like colors'},
    ],
  },
  {
    id: 'demo-hoodie',
    handle: 'demo-hoodie',
    title: 'Heavyweight Hoodie',
    vendor: 'NORTHLINE',
    image: {
      url: 'https://cdn.shopify.com/mock-shop-production-media/_seeds/demostore/3d4d46da1bdbda2bf52f92987e6d4108770eb0a8f233f63a279849fce731f5af.jpg',
      altText: 'Sample image of a heavyweight hoodie',
    },
    price: {amount: '118.00', currencyCode: 'USD'},
    description:
      'A substantial layer with a softly structured hood, ribbed trim, and a roomy front pocket. The brushed interior is made for cool starts and late finishes.',
    options: [
      {name: 'Size', values: ['XS', 'S', 'M', 'L', 'XL']},
      {name: 'Color', values: ['Oat', 'Charcoal']},
    ],
    details: [
      {label: 'Material', value: 'Heavyweight cotton blend fleece'},
      {label: 'Fit', value: 'Relaxed fit with dropped shoulders'},
      {label: 'Care', value: 'Machine wash cold; reshape while damp'},
    ],
  },
];

export function getDemoProduct(handle: string) {
  return DEMO_PRODUCTS.find((product) => product.handle === handle);
}
