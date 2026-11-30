type HeroImage = {url: string; altText: string | null};

type HeroCollection = {
  title: string;
  handle: string;
  description: string;
  image: HeroImage | null;
  products: {nodes: readonly {featuredImage: HeroImage | null}[]};
};

export type HomeHeroData = {
  heading: string;
  description: string | null;
  image: HeroImage | null;
  to: string;
  isDemoImage: boolean;
};

/**
 * Builds the homepage hero from the most recently updated collection with an
 * image. If every collection is missing imagery, it uses the newest collection
 * as a text-only fallback. Without collections, the hero shows the shop name.
 */
export function selectHomeHero(
  collections: readonly HeroCollection[],
  shopName: string,
  demoImage: HeroImage | null = null,
): HomeHeroData {
  const collection =
    collections.find(
      ({image, products}) =>
        image || products.nodes.some((product) => product.featuredImage),
    ) ?? collections[0];
  if (!collection) {
    return {
      heading: shopName,
      description: null,
      image: demoImage,
      to: '/collections',
      isDemoImage: Boolean(demoImage),
    };
  }

  const image =
    collection.image ??
    collection.products.nodes.find((product) => product.featuredImage)
      ?.featuredImage ??
    null;

  if (!image && demoImage) {
    return {
      heading: 'Everyday essentials',
      description: 'A sample storefront preview. Demo items are not for sale.',
      image: demoImage,
      to: '/collections',
      isDemoImage: true,
    };
  }

  return {
    heading: collection.title,
    description: collection.description.trim() || null,
    image,
    to: `/collections/${collection.handle}`,
    isDemoImage: false,
  };
}
