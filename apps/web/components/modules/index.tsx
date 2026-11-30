import type { StegaBranded } from "@sanity/client/stega";
import { Fragment } from "react";

import CarouselOne from "@/components/modules/carousel-one";
import FullWidthImage from "@/components/modules/FullWidthImage";
import TextWrapImage from "@/components/modules/TextWrapImage";
import CustomPortableText from "@/components/PortableText";
import type { PostQueryResult } from "@/sanity.types";

import Acknowledgement from "./Acknowledgement";
import StorySection, { StoryContents } from "./StorySection";

/** One entry of a post's `modules` array, as returned by `postQuery`. */
type Module = StegaBranded<
  NonNullable<NonNullable<PostQueryResult>["modules"]>[number]
>;

export function ModuleContent({
  module,
  hasContents = false,
}: {
  module: Module;
  /** True when the page lists its story sections as jump links. */
  hasContents?: boolean;
}) {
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
    case "storySection":
      return (
        <StorySection
          content={module.content}
          section={module}
          showBackLink={hasContents}
        />
      );
    case "carouselOne":
      return <CarouselOne block={module} />;
    default:
      return null;
  }
}

export default function Modules({ modules = [] }: { modules?: Module[] }) {
  const sections = modules.filter((module) => module._type === "storySection");
  // Two or more story sections get jump links, placed before the first one.
  const hasContents = sections.length > 1;
  const [firstSection] = sections;

  return (
    <div className="relative w-full overflow-hidden">
      {modules.map((module) => (
        <Fragment key={module._key}>
          {hasContents && module === firstSection ? (
            <StoryContents sections={sections} />
          ) : null}
          <ModuleContent hasContents={hasContents} module={module} />
        </Fragment>
      ))}
    </div>
  );
}
