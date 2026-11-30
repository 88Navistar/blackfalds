import { stegaClean } from "@sanity/client/stega";
import { Image } from "next-sanity/image";

import { ContainerMD } from "@/components/ContainerMD";
import type { SanityImageValue } from "@/sanity/lib/utils";
import { urlForImage } from "@/sanity/lib/utils";

interface CoverImageProps {
  image?: SanityImageValue | null;
  priority?: boolean;
}

export default function CoverImage(props: CoverImageProps) {
  const { image: source, priority } = props;

  const image = source?.asset?._ref ? (
    <Image
      alt={stegaClean(source?.alt) || ""}
      className="rounded-lg shadow-md transition-shadow"
      height={source?.asset?.metadata?.dimensions?.height || 800}
      priority={priority}
      sizes="100vw"
      src={urlForImage(source)?.auto("format").url() as string}
      width={source?.asset?.metadata?.dimensions?.width || 1280}
    />
  ) : (
    <div className="bg-slate-50" style={{ paddingTop: "100%" }} />
  );

  return (
    <ContainerMD>
      <div className="relative">{image}</div>
    </ContainerMD>
  );
}
