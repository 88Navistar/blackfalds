import Image from "next/image";
import { stegaClean } from "next-sanity";

import ContainerBlock from "@/components/ContainerBlock";
import { BlockHeadingDark } from "@/components/Text";
import {
  Carousel,
  CarouselContent,
  CarouselCounter,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { urlFor } from "@/sanity/lib/utils";

const CAROUSEL_SIZES = {
  one: "basis-full",
  two: "basis-full md:basis-1/2",
  three: "basis-full md:basis-1/2 lg:basis-1/3",
} as const;

// const IMAGE_SIZES = {
//   one: "h-[30rem] sm:h-[40rem] lg:h-[31.25rem] xl:h-[35rem]",
//   two: "h-[30rem] md:h-[22rem] lg:h-[30rem] xl:h-[35rem]",
//   three: "h-[30rem] md:h-[20rem] xl:h-[25rem]",
// } as const;

type CarouselSize = keyof typeof CAROUSEL_SIZES;

// The image shape projected by the carouselOne queries (home page and post modules).
interface CarouselImage {
  alt?: string | null;
  asset?: {
    _id?: string;
    url?: string | null;
    metadata?: {
      lqip?: string | null;
      dimensions?: { width?: number | null; height?: number | null } | null;
    } | null;
  } | null;
}

// Strings may carry stega (visual editing) markers, so the enum-like fields are
// typed loosely and cleaned with stegaClean() before they drive any logic.
interface Carousel1Props {
  description?: string | null;
  images?: CarouselImage[] | null;
  indicators?: string | null;
  size?: string | null;
  title?: string | null;
}

function toCarouselSize(value: string | null | undefined): CarouselSize {
  const cleaned = stegaClean(value);
  return cleaned === "two" || cleaned === "three" ? cleaned : "one";
}

export default function CarouselOne({ block }: { block: Carousel1Props }) {
  const { title, description, size, indicators, images } = block;
  const stegaIndicators = stegaClean(indicators) ?? "none";
  const carouselSize = toCarouselSize(size);

  return (
    <div className="my-8 md:my-16">
      <ContainerBlock className="bg-gold-100 dark:bg-gold-900">
        <BlockHeadingDark description={description ?? ""} title={title ?? ""} />
        {images && images.length > 0 && (
          <Carousel className="">
            <CarouselContent className="">
              {images.map((image, index) => {
                const width = image.asset?.metadata?.dimensions?.width || 1200;
                const height = image.asset?.metadata?.dimensions?.height || 800;
                const aspectRatio = `${width} / ${height}`;

                return (
                  <CarouselItem
                    className={CAROUSEL_SIZES[carouselSize]}
                    key={`${index}-${image.alt}`}
                  >
                    {image && (
                      <div className="space-y-2">
                        <div
                          className={cn(
                            "relative mx-auto w-full overflow-hidden rounded-lg"
                          )}
                          style={{ aspectRatio }}
                        >
                          <Image
                            alt={image.alt || ""}
                            blurDataURL={image.asset?.metadata?.lqip || ""}
                            className="object-cover"
                            fill
                            placeholder="blur"
                            quality={90}
                            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                            src={urlFor(image)?.url() || ""}
                          />
                        </div>
                        {image.alt && (
                          <p className="prose-sm prose-stone dark:prose-invert text-center">
                            {image.alt}
                          </p>
                        )}
                      </div>
                    )}
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious
              className="-left-3 md:-left-8 xl:-left-12"
              variant="secondary"
            />
            <CarouselNext
              className="-right-3 md:-right-8 xl:-right-12"
              variant="secondary"
            />
            {stegaIndicators !== "none" && (
              <div className="flex w-full justify-center">
                {stegaIndicators === "dots" && <CarouselDots />}
                {stegaIndicators === "count" && <CarouselCounter />}
              </div>
            )}
          </Carousel>
        )}
      </ContainerBlock>
    </div>
  );
}
