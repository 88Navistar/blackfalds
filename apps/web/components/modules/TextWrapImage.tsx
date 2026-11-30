import { stegaClean } from "@sanity/client/stega";
import Image from "next/image";
import type { ComponentProps } from "react";

import CustomPortableText from "@/components/PortableText";
import type { SanityImageValue } from "@/sanity/lib/utils";
import { urlForImage } from "@/sanity/lib/utils";

export type ImageAlignment = "left" | "right";
export type ImageWidth = "small" | "medium" | "large";
export const IMAGE_WIDTH_CLASSES = {
  small: "w-1/4",
  medium: "w-1/2",
  large: "w-3/4",
} as const;

interface TextWrapImageProps {
  // Strings may carry stega (visual editing) markers; cleaned before use.
  alignment?: string | null;
  content?: ComponentProps<typeof CustomPortableText>["value"] | null;
  image?: SanityImageValue | null;
  width?: string | null;
}

function widthClass(width: string | null | undefined) {
  const cleaned = stegaClean(width);
  return cleaned === "small" || cleaned === "medium" || cleaned === "large"
    ? IMAGE_WIDTH_CLASSES[cleaned]
    : "";
}

export default function TextWrapImage({
  image,
  content,
  alignment,
  width,
}: TextWrapImageProps) {
  const floatClass =
    stegaClean(alignment) === "right" ? "float-right" : "float-left";

  return (
    <div className="mx-auto max-w-7xl">
      <div className="relative mx-auto max-w-3xl">
        {image ? (
          <Image
            alt={stegaClean(image.alt || "Historical Image")}
            className={`${floatClass} ${widthClass(width)} mx-4 mt-2 mb-4`}
            height={image.asset?.metadata?.dimensions?.height || 200}
            src={urlForImage(image)?.url() || ""}
            width={image.asset?.metadata?.dimensions?.width || 200}
          />
        ) : null}
        {content ? (
          <div className="px-2 text-balance sm:px-4">
            <CustomPortableText value={content} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
