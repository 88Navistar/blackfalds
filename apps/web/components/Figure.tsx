import { stegaClean } from "@sanity/client/stega";
import Image from "next/image";
import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";
import type { SanityImageValue } from "@/sanity/lib/utils";
import { urlForImage } from "@/sanity/lib/utils";

/** A `figure` from `storyContent`, as `postQuery` returns it. */
export interface FigureValue {
  _key?: string;
  alt?: string | null;
  caption?: string | null;
  credit?: string | null;
  image?: SanityImageValue | null;
  layout?: string | null;
}

const LAYOUT_CLASSES = {
  full: "clear-both my-8",
  narrow: "clear-both mx-auto my-8 sm:w-3/5",
  left: "my-8 sm:float-left sm:mt-2 sm:mr-6 sm:mb-4 sm:w-1/2",
  right: "my-8 sm:float-right sm:mt-2 sm:mb-4 sm:ml-6 sm:w-1/2",
} as const;

const SIZES = {
  full: "(min-width: 768px) 720px, 100vw",
  half: "(min-width: 640px) 360px, 100vw",
} as const;

// Asset ids encode the size: image-<hash>-<width>x<height>-<format>.
const REF_DIMENSIONS = /-(?<width>\d+)x(?<height>\d+)-\w+$/u;

function dimensions(image: SanityImageValue) {
  const meta = image.asset?.metadata?.dimensions;
  if (meta?.width && meta.height) {
    return { width: meta.width, height: meta.height };
  }
  const groups = image.asset?._ref?.match(REF_DIMENSIONS)?.groups;
  return groups
    ? { width: Number(groups.width), height: Number(groups.height) }
    : { width: 1200, height: 800 };
}

function layoutOf(value: FigureValue): keyof typeof LAYOUT_CLASSES {
  const layout = stegaClean(value.layout);
  return layout === "left" || layout === "right" || layout === "narrow"
    ? layout
    : "full";
}

/** A captioned photo. The caption is smaller than the body text; the credit is italic. */
export function Figure({
  value,
  className,
  sizes,
}: {
  value: FigureValue;
  className?: string;
  sizes?: string;
}) {
  const { image, caption, credit } = value;
  const src = image ? urlForImage(image)?.width(1600).url() : undefined;
  if (!(image && src)) {
    return null;
  }
  const layout = layoutOf(value);
  const { width, height } = dimensions(image);
  const lqip = image.asset?.metadata?.lqip;

  return (
    <figure className={cn("not-prose", className ?? LAYOUT_CLASSES[layout])}>
      <Image
        alt={stegaClean(value.alt || caption || "Historical photo")}
        blurDataURL={lqip ?? undefined}
        className="h-auto w-full rounded-md"
        height={height}
        placeholder={lqip ? "blur" : "empty"}
        sizes={sizes ?? (layout === "full" ? SIZES.full : SIZES.half)}
        src={src}
        width={width}
      />
      {caption || credit ? (
        <figcaption className="mt-2 text-sm leading-snug wrap-anywhere text-stone-600 dark:text-stone-400">
          {caption}
          {caption && credit ? " " : null}
          {credit ? <span className="italic">{credit}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

function aspectRatio(figure: FigureValue) {
  if (!figure.image) {
    return 1;
  }
  const { width, height } = dimensions(figure.image);
  return width / height;
}

/**
 * Captioned photos in rows of two (one column on phones). Each column's width
 * is proportional to its photo's aspect ratio, so the photos in a row line up
 * at the same height whatever their orientation.
 */
export function FigureGallery({
  value,
}: {
  value: { images?: FigureValue[] | null };
}) {
  const images = (value.images ?? []).filter((figure) => figure.image);
  const rows: FigureValue[][] = [];
  for (let index = 0; index < images.length; index += 2) {
    rows.push(images.slice(index, index + 2));
  }
  if (rows.length === 0) {
    return null;
  }
  return (
    <div className="not-prose clear-both my-8 space-y-6">
      {rows.map((row) => (
        <div
          className="grid grid-cols-1 items-start gap-6 sm:grid-cols-(--cols)"
          key={row.map((figure) => figure._key).join("-")}
          style={
            {
              "--cols": row
                .map(
                  (figure) => `minmax(0, ${aspectRatio(figure).toFixed(3)}fr)`
                )
                .join(" "),
            } as CSSProperties
          }
        >
          {row.map((figure, index) => (
            <Figure
              className="m-0"
              key={figure._key ?? index}
              sizes={row.length > 1 ? SIZES.half : SIZES.full}
              value={figure}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
