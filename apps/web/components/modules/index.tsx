import type { StegaBranded } from "@sanity/client/stega";

import CarouselOne from "@/components/modules/carousel-one";
import FullWidthImage from "@/components/modules/FullWidthImage";
import TextWrapImage from "@/components/modules/TextWrapImage";
import CustomPortableText from "@/components/PortableText";
import type { PostQueryResult } from "@/sanity.types";

import Acknowledgement from "./Acknowledgement";

/** One entry of a post's `modules` array, as returned by `postQuery`. */
type Module = StegaBranded<
  NonNullable<NonNullable<PostQueryResult>["modules"]>[number]
>;

export function ModuleContent({ module }: { module: Module }) {
  switch (module._type) {
    case "acknowledgement":
      return <Acknowledgement content={module.content} />;
    case "fullWidthImage":
      return <FullWidthImage caption={module.caption} image={module.image} />;
    case "moduleBlock":
      return (
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 lg:px-0">
          <CustomPortableText value={module.content} />
        </div>
      );
    case "textWrapImage":
      return (
        <TextWrapImage
          alignment={module.alignment}
          content={module.content}
          image={module.image}
          width={module.width}
        />
      );
    case "carouselOne":
      return <CarouselOne block={module} />;
    default:
      return null;
  }
}

export default function Modules({ modules = [] }: { modules?: Module[] }) {
  return (
    <div className="relative w-full overflow-hidden">
      {modules.map((module) => (
        <ModuleContent key={module._key} module={module} />
      ))}
    </div>
  );
}
