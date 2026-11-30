import {gql, type StorefrontApi} from '@shopify/hydrogen';

import {storefrontClientContext} from '~/lib/storefront';
import {formatPageTitle, getShopNameFromRootMatch} from '~/lib/storefront-shop';

import type {Route} from './+types/pages.$handle';

const PAGE_QUERY = gql(`
  query StorePage($handle: String!) {
    page(handle: $handle) {
      id
      handle
      title
      body
      seo {
        title
        description
      }
    }
  }
`);

type PageData = NonNullable<StorefrontApi.ResultOf<typeof PAGE_QUERY>['page']>;

export async function loader({context, params}: Route.LoaderArgs) {
  const handle = params.handle;
  if (!handle) throw new Response('Not Found', {status: 404});

  const storefrontClient = context.get(storefrontClientContext);
  const {data, errors} = await storefrontClient.graphql(PAGE_QUERY, {
    variables: {handle},
  });
  if (errors || !data?.page) throw new Response('Not Found', {status: 404});

  return {page: data.page};
}

export function meta({loaderData, matches}: Route.MetaArgs) {
  const shopName = getShopNameFromRootMatch(matches[0]);
  const page = loaderData?.page as PageData | undefined;
  return [
    {
      title:
        page?.seo?.title ?? formatPageTitle(page?.title ?? 'Page', shopName),
    },
    ...(page?.seo?.description
      ? [{name: 'description', content: page.seo.description}]
      : []),
  ];
}

export default function StorePage({loaderData}: Route.ComponentProps) {
  const page = loaderData?.page as PageData | undefined;
  if (!page) return null;

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="max-w-page px-margin mx-auto w-full flex-1 py-12 md:py-20"
    >
      <article className="mx-auto max-w-3xl">
        <h1 className="type-display text-on-surface mb-8">{page.title}</h1>
        <div
          className="richtext text-on-surface-secondary"
          dangerouslySetInnerHTML={{__html: page.body}}
        />
      </article>
    </main>
  );
}
