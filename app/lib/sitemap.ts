import {
  gql,
  type StorefrontApi,
  type StorefrontClient,
} from '@shopify/hydrogen';

const SITEMAP_INDEX_QUERY = gql(`
  query SitemapIndex {
    products: sitemap(type: PRODUCT) { pagesCount { count } }
    collections: sitemap(type: COLLECTION) { pagesCount { count } }
    pages: sitemap(type: PAGE) { pagesCount { count } }
  }
`);

const SITEMAP_PAGE_QUERY = gql(`
  query SitemapPage($type: SitemapType!, $page: Int!) {
    sitemap(type: $type) {
      resources(page: $page) {
        hasNextPage
        items {
          handle
          updatedAt
        }
      }
    }
  }
`);

const SITEMAP_TYPES = {
  products: {apiType: 'PRODUCT', path: 'products'},
  collections: {apiType: 'COLLECTION', path: 'collections'},
  pages: {apiType: 'PAGE', path: 'pages'},
} as const;

type SitemapName = keyof typeof SITEMAP_TYPES;
type SitemapIndexData = StorefrontApi.ResultOf<typeof SITEMAP_INDEX_QUERY>;
type SitemapPageData = StorefrontApi.ResultOf<typeof SITEMAP_PAGE_QUERY>;

function xmlEscape(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function xmlResponse(body: string): Response {
  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}

export async function createSitemapIndex(
  storefrontClient: Pick<StorefrontClient, 'graphql'>,
  origin: string,
): Promise<Response> {
  const result = await storefrontClient.graphql(SITEMAP_INDEX_QUERY);
  const data = result.data as SitemapIndexData | undefined;
  if (result.errors || !data)
    throw new Response('Unable to load sitemap index', {status: 502});

  const sitemapPages = [
    {path: 'products', count: Number(data.products.pagesCount?.count ?? 0)},
    {
      path: 'collections',
      count: Number(data.collections.pagesCount?.count ?? 0),
    },
    {path: 'pages', count: Number(data.pages.pagesCount?.count ?? 0)},
  ];
  const sitemapUrls = sitemapPages.flatMap(({path, count}) =>
    Array.from({length: count}, (_, index) => {
      const url = `${origin}/sitemap/${path}/${index + 1}.xml`;
      return `<sitemap><loc>${xmlEscape(url)}</loc></sitemap>`;
    }),
  );

  return xmlResponse(
    `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemapUrls.join('')}</sitemapindex>`,
  );
}

export async function createSitemapPage(
  storefrontClient: Pick<StorefrontClient, 'graphql'>,
  origin: string,
  name: string,
  pageNumber: string,
): Promise<Response> {
  if (!(name in SITEMAP_TYPES)) throw new Response('Not Found', {status: 404});
  const page = Number(pageNumber);
  if (!Number.isInteger(page) || page < 1)
    throw new Response('Not Found', {status: 404});

  const type = SITEMAP_TYPES[name as SitemapName];
  const result = await storefrontClient.graphql(SITEMAP_PAGE_QUERY, {
    variables: {type: type.apiType, page},
  });
  const data = result.data as SitemapPageData | undefined;
  if (result.errors || !data)
    throw new Response('Unable to load sitemap page', {status: 502});

  const resources = data.sitemap?.resources;
  if (!resources)
    throw new Response('Unable to load sitemap resources', {status: 502});
  const {hasNextPage, items} = resources;
  if (page > 1 && items.length === 0 && !hasNextPage) {
    throw new Response('Not Found', {status: 404});
  }

  const entries = items.map(({handle, updatedAt}) => {
    const url = `${origin}/${type.path}/${encodeURIComponent(handle)}`;
    return `<url><loc>${xmlEscape(url)}</loc><lastmod>${xmlEscape(updatedAt)}</lastmod></url>`;
  });

  return xmlResponse(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join('')}</urlset>`,
  );
}
