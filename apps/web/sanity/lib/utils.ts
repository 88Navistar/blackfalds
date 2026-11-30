import type { ImageUrlBuilder, SanityImageSource } from "@sanity/image-url";
import { createImageUrlBuilder } from "@sanity/image-url";
import type { CreateDataAttributeProps } from "next-sanity";
import { createDataAttribute } from "next-sanity";
import { dataset, projectId, studioUrl } from "@/sanity/lib/api";

/**
 * A Sanity image field as our queries return it. The asset is either a plain
 * reference or dereferenced with `url` / `metadata` (see `imageWithMetadata` in
 * queries.ts). Replaces `Image` from the `sanity` package, which the web app
 * doesn't depend on.
 */
export interface SanityImageValue {
  alt?: string | null;
  asset?: {
    _ref?: string;
    metadata?: {
      dimensions?: {
        aspectRatio?: number | null;
        height?: number | null;
        width?: number | null;
      } | null;
      lqip?: string | null;
    } | null;
    mimeType?: string | null;
    url?: string | null;
  } | null;
  [key: string]: unknown;
}

/**
 * A link as stored in Sanity or as returned by the `linkReference` projection
 * in queries.ts (where `resourcePage` and `project` are resolved to slugs).
 */
export interface LinkValue {
  href?: string | null;
  linkType?: string | null;
  mail?: string | null;
  openInNewTab?: boolean | null;
  project?: unknown;
  resourcePage?: unknown;
  staticpage?: string | null;
}

const imageBuilder: ImageUrlBuilder = createImageUrlBuilder({
  projectId,
  dataset,
});

/** URL builder for an image field; undefined if it has no asset reference. */
export const urlForImage = (source: SanityImageValue | null | undefined) => {
  if (!source?.asset?._ref) {
    return;
  }

  return imageBuilder.image(source).auto("format").fit("max");
};

/** URL builder that doesn't require an asset `_ref` (SVGs are left as-is). */
export const urlFor = (source: SanityImageSource): ImageUrlBuilder => {
  const builder = imageBuilder.image(source);
  const isSvg =
    (source as { asset?: { mimeType?: string } }).asset?.mimeType ===
    "image/svg+xml";

  return isSvg ? builder : builder.format("webp").fit("crop");
};

export function resolveOpenGraphImage(
  image: SanityImageValue | null | undefined,
  width = 1200,
  height = 627
): { url: string; alt: string; width: number; height: number } | undefined {
  if (!image) {
    return;
  }
  const url = urlForImage(image)?.width(width).height(height).fit("crop").url();
  if (!url) {
    return;
  }
  return { url, alt: image.alt || "", width, height };
}

const asString = (value: unknown) =>
  typeof value === "string" && value ? value : null;

/** Turns a link into a URL, or null if it can't be resolved. */
export function linkResolver(link: LinkValue | null | undefined) {
  if (!link) {
    return null;
  }

  // Older links have an href but no linkType.
  const linkType = link.linkType ?? (link.href ? "href" : null);

  switch (linkType) {
    case "href":
      return asString(link.href);
    case "staticpage":
      return asString(link.staticpage);
    case "resourcePage": {
      const slug = asString(link.resourcePage);
      return slug ? `/resources/${slug}` : null;
    }
    // Rich text links use "project"; older link objects used "post".
    case "project":
    case "post": {
      const slug = asString(link.project);
      return slug ? `/projects/${slug}` : null;
    }
    case "mail": {
      const email = asString(link.mail);
      return email ? `mailto:${email}` : null;
    }
    default:
      return null;
  }
}

type DataAttributeConfig = CreateDataAttributeProps &
  Required<Pick<CreateDataAttributeProps, "id" | "type" | "path">>;

export function dataAttr(config: DataAttributeConfig) {
  return createDataAttribute({
    projectId,
    dataset,
    baseUrl: studioUrl,
  }).combine(config);
}
