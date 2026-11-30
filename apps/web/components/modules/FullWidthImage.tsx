import { stegaClean } from "@sanity/client/stega";
import Image from "next/image";

import { ContainerMD } from "@/components/ContainerMD";
import type { SanityImageValue } from "@/sanity/lib/utils";
import { urlForImage } from "@/sanity/lib/utils";

interface FullWidthImageProps {
  caption?: string | null;
  image?: SanityImageValue | null;
}

export default function FullWidthImage({
  image,
  caption,
}: FullWidthImageProps) {
  return (
    <ContainerMD className="bg-gold-100 dark:bg-gold-900 mx-auto my-2 flex flex-col items-center justify-center rounded-lg px-6 pt-6 pb-2 lg:px-12 lg:pt-12 lg:pb-8">
      {image ? (
        <div className="">
          <Image
            alt={stegaClean(image.alt || caption || "Full width image")}
            className="h-auto w-full rounded-lg"
            height={image.asset?.metadata?.dimensions?.height || 800}
            src={urlForImage(image)?.url() || ""}
            width={image.asset?.metadata?.dimensions?.width || 800}
          />
        </div>
      ) : null}
      {caption ? <p className="pt-4">{caption}</p> : null}
    </ContainerMD>
  );
}
