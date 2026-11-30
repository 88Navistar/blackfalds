import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";
import { sanityFetchMetadata } from "@/sanity/lib/live";
import { sitemapData } from "@/sanity/lib/queries";

/**
 * sitemap.xml, built from published Sanity content.
 * https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { data } = await sanityFetchMetadata({
    query: sitemapData,
    perspective: "published",
  });

  const sitemapEntries: MetadataRoute.Sitemap = [
    // The projects index isn't a Sanity document.
    { url: `${SITE_URL}/projects`, lastModified: new Date() },
  ];

  for (const doc of data ?? []) {
    // Documents that match no branch of the projection come back as `{}`.
    if (!("_type" in doc)) {
      continue;
    }
    const url = resolveUrl(doc._type, doc.slug);
    if (!url) {
      continue;
    }
    sitemapEntries.push({
      url,
      lastModified: doc._updatedAt ? new Date(doc._updatedAt) : new Date(),
    });
  }

  return sitemapEntries;
}

function resolveUrl(type: string, slug: string | null | undefined) {
  switch (type) {
    case "homePageSingleton":
      return SITE_URL;
    case "aboutPage":
      return `${SITE_URL}/about`;
    case "contactPage":
      return `${SITE_URL}/contact`;
    case "resourcePage":
      return slug ? `${SITE_URL}/resources/${slug}` : null;
    case "post":
      return slug ? `${SITE_URL}/projects/${slug}` : null;
    default:
      return null;
  }
}
