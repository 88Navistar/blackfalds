import type { ImageUrlBuilder, SanityImageSource } from "@sanity/image-url";
import { createImageUrlBuilder } from "@sanity/image-url";
import type { CreateDataAttributeProps } from "next-sanity";
import { createDataAttribute } from "next-sanity";
import { dataset, projectId, studioUrl } from "@/sanity/lib/api";
import type { Link } from "@/sanity.types";

// Minimal shape of a Sanity image field (replaces `Image` from the `sanity` package,
// which the web app no longer depends on).
type Image = {
  asset?: { _ref?: string } | null;
  alt?: string | null;
  [key: string]: unknown;
};

/**
 * A `link` object as returned by the `linkReference` GROQ projection in
 * queries.ts: references are already resolved to slugs.
 */
type ResolvedLinkValue = Omit<Link, "resourcePage" | "post"> & {
  resourcePage?: string | null;
  project?: string | null;
};
const imageBuilder: ImageUrlBuilder = createImageUrlBuilder({
  projectId: projectId || "",
  dataset: dataset || "",
});
// Must have _ref asset{_ref}
export const urlForImage = (source: Image | null | undefined) => {
  // Ensure that source image contains a valid reference
  if (!source?.asset?._ref) {
    return;
  }

  return imageBuilder?.image(source).auto("format").fit("max");
};
// Use this one to avoid _ref condition
export const urlFor = (source: SanityImageSource): ImageUrlBuilder => {
  const builder = createImageUrlBuilder({ projectId, dataset });
  const imageBuilderTwo: ImageUrlBuilder = builder.image(source);

  // Check if it's an object with asset property that has mimeType
  const sourceObj = source as { asset?: { mimeType?: string } };
  const isSvg = sourceObj?.asset?.mimeType === "image/svg+xml";

  if (isSvg) {
    return imageBuilderTwo;
  }

  return imageBuilderTwo.format("webp").fit("crop");
};
export function resolveOpenGraphImage(
  image: Image | null | undefined,
  width = 1200,
  height = 627
): { url: string; alt: string; width: number; height: number } | undefined {
  if (!image) {
    return;
  }
  const url =
    urlForImage(image)?.width(1200).height(627).fit("crop").url() || "";
  if (!url) {
    return;
  }
  return { url, alt: image?.alt || "", width, height };
}

// Turns a resolved `link` object into a URL, or null if it can't be resolved.
export function linkResolver(link: ResolvedLinkValue | undefined) {
  if (!link) {
    return null;
  }

  if (!link.linkType && link.href) {
    link.linkType = "href";
  }

  switch (link.linkType) {
    case "href":
      return link.href || null;
    case "staticpage":
      return link.staticpage || null;
    case "resourcePage":
      if (link?.resourcePage && typeof link.resourcePage === "string") {
        return `/resources/${link.resourcePage}`;
      }
      break;
    // Internal project links: the schema value is "post" and the query returns
    // the referenced post's slug as `project`.
    case "post":
      if (link?.project && typeof link.project === "string") {
        return `/projects/${link.project}`;
      }
      break;
    case "mail":
      if (link?.mail && typeof link.mail === "string") {
        return `mailto:${link.mail}`;
      }
      break;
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
