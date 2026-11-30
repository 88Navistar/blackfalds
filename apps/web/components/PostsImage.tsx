import { stegaClean } from "@sanity/client/stega";
import { Image } from "next-sanity/image";
import type { SanityImageValue } from "@/sanity/lib/utils";
import { urlForImage } from "@/sanity/lib/utils";

interface PostsImageProps {
  image?: SanityImageValue | null;
  priority?: boolean;
}

export default function PostsImage(props: PostsImageProps) {
  const { image: source, priority } = props;
  const image = source?.asset?._ref ? (
    <Image
      alt={stegaClean(source?.alt) || ""}
      className="mx-auto shadow-md transition-shadow hover:shadow-lg"
      height={source?.asset?.metadata?.dimensions?.height || 200}
      priority={priority}
      sizes="(max-width: 768px) 100vw, 300px"
      src={urlForImage(source)?.url() as string}
      width={source?.asset?.metadata?.dimensions?.width || 300}
    />
  ) : (
    <div className="bg-slate-50" style={{ paddingTop: "100%" }} />
  );

  return <div className="relative">{image}</div>;
}
