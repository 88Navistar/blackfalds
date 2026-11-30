import type { StegaBranded } from "@sanity/client/stega";
import { stegaClean } from "@sanity/client/stega";
import Image from "next/image";

import type { HomePageSingletonQueryResult } from "@/sanity.types";

type Hero = StegaBranded<NonNullable<HomePageSingletonQueryResult>["hero"]>;

export default function HeroSection({ hero }: { hero: Hero | null }) {
  // `type` is a plain string field, so it carries stega markers in draft mode.
  const heroType: string | null | undefined = stegaClean(hero?.hero?.type);
  switch (heroType) {
    case "fullWidth": {
      const fullWidthData = hero?.hero?.fullWidth;
      if (!fullWidthData) {
        return null;
      }

      return (
        <div className="relative">
          {fullWidthData.image?.asset ? (
            <Image
              alt={stegaClean(fullWidthData.image.alt) || "Blackfalds 1880"}
              className="mt-8 w-full rounded-sm shadow-lg md:mt-16"
              height={
                fullWidthData.image.asset.metadata?.dimensions?.height || 704
              }
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              src={fullWidthData.image.asset.url || ""}
              width={
                fullWidthData.image.asset.metadata?.dimensions?.width || 1800
              }
            />
          ) : null}
          <div className="absolute inset-x-50 top-2 flex flex-col items-center justify-center text-center whitespace-nowrap lg:top-10">
            <h2 className="xs:text-fluid-lg font-headings text-fluid-base sm:text-fluid-2xl lg:text-fluid-3xl font-bold text-stone-900 drop-shadow-lg">
              {fullWidthData.title}
            </h2>
            <h2 className="font-headings text-fluid-lg sm:text-fluid-xl lg:text-fluid-3xl font-bold text-stone-700 drop-shadow-lg">
              {fullWidthData.tagline}
            </h2>
          </div>
        </div>
      );
    }

    case "halfWidth":
      return <div>Half width hero coming soon...</div>;

    case "video":
      return <div>Video hero coming soon...</div>;

    default:
      return null;
  }
}
