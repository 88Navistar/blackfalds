import { cookies, draftMode } from "next/headers";
import type { QueryParams } from "next-sanity";
import type { LivePerspective } from "next-sanity/live";
import { defineLive, resolvePerspectiveFromCookies } from "next-sanity/live";

import { client } from "./client";
import { token } from "./token";

/**
 * Sanity Live with Next.js Cache Components.
 * https://www.sanity.io/docs/nextjs/cache-components
 *
 * Fetch data only inside `'use cache'` components that receive `perspective`
 * and `stega` as props (see the Page -> Dynamic -> Cached pattern in app/).
 */

/**
 * Added to every cache entry `sanityFetch` creates, so the publish webhook
 * (app/api/revalidate/route.ts) can expire all Sanity content at once. Without
 * it, published changes only reach cached pages while a visitor happens to be
 * connected to <SanityLive>.
 */
export const SANITY_CACHE_TAG = "sanity";

const live = defineLive({
  client,
  // Required for draft content in the Presentation tool.
  serverToken: token,
  // Shared with the browser only during a valid Next.js draft mode session.
  browserToken: token,
  // Requires explicit `perspective` / `stega` on every fetch and
  // `includeDrafts` on <SanityLive>.
  strict: true,
});

export const { SanityLive } = live;

export const sanityFetch: typeof live.sanityFetch = (options) =>
  live.sanityFetch({
    ...options,
    tags: [SANITY_CACHE_TAG, ...(options.tags ?? [])],
  });

export interface DynamicFetchOptions {
  perspective: LivePerspective;
  stega: boolean;
}

/**
 * Resolves `perspective` and `stega` outside a `'use cache'` boundary.
 * Reads cookies in draft mode, so call it inside <Suspense> (or a route with a
 * loading.tsx).
 */
export async function getDynamicFetchOptions(): Promise<DynamicFetchOptions> {
  const { isEnabled: isDraftMode } = await draftMode();
  if (!isDraftMode) {
    return { perspective: "published", stega: false };
  }

  const jar = await cookies();
  const perspective = await resolvePerspectiveFromCookies({ cookies: jar });
  return { perspective: perspective ?? "drafts", stega: true };
}

/** For `generateStaticParams` only. */
export async function sanityFetchStaticParams<
  const QueryString extends string,
>({ query, params = {} }: { query: QueryString; params?: QueryParams }) {
  "use cache";
  const { data } = await sanityFetch({
    query,
    params,
    perspective: "published",
    stega: false,
  });
  return { data };
}

/** For `generateMetadata`, `sitemap.ts` and other metadata routes. */
export async function sanityFetchMetadata<const QueryString extends string>({
  query,
  params = {},
  perspective,
}: {
  query: QueryString;
  params?: QueryParams;
  perspective: LivePerspective;
}) {
  "use cache";
  const { data } = await sanityFetch({
    query,
    params,
    perspective,
    stega: false,
  });
  return { data };
}
