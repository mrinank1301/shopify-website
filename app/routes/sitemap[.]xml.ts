import {storefrontClientContext} from '~/lib/storefront';
import {createSitemapIndex} from '~/lib/sitemap';

import type {Route} from './+types/sitemap[.]xml';

export async function loader({context, request}: Route.LoaderArgs) {
  const storefrontClient = context.get(storefrontClientContext);
  return createSitemapIndex(storefrontClient, new URL(request.url).origin);
}
