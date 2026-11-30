import {storefrontClientContext} from '~/lib/storefront';
import {createSitemapPage} from '~/lib/sitemap';

import type {Route} from './+types/sitemap.$type.$page[.]xml';

export async function loader({context, params, request}: Route.LoaderArgs) {
  const storefrontClient = context.get(storefrontClientContext);
  return createSitemapPage(
    storefrontClient,
    new URL(request.url).origin,
    params.type,
    params.page,
  );
}
