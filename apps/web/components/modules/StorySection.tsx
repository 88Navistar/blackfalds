import { stegaClean } from "@sanity/client/stega";
import type { ComponentProps } from "react";

import CustomPortableText from "@/components/PortableText";
import { slugify } from "@/lib/utils";

type PortableTextValue = ComponentProps<typeof CustomPortableText>["value"];

const PROSE = "prose prose-stone md:prose-lg dark:prose-invert w-full";
// Keeps anchored headings clear of the fixed header (h-16, md:h-28).
const SCROLL_MARGIN = "scroll-mt-20 md:scroll-mt-32";

export interface StorySectionValue {
  _key: string;
  anchor?: string | null;
  title?: string | null;
}

/** The #anchor for a story section: its anchor field, else its slugified heading. */
export function sectionId({ _key, anchor, title }: StorySectionValue) {
  return stegaClean(anchor) || slugify(stegaClean(title) ?? "") || _key;
}

/** Jump links to each story section, shown when a project has two or more. */
export function StoryContents({ sections }: { sections: StorySectionValue[] }) {
  return (
    <div className="px-4">
      <nav
        aria-labelledby="contents-heading"
        className={`bg-gold-100 dark:bg-gold-900 mx-auto my-8 max-w-prose rounded-lg p-6 ${SCROLL_MARGIN}`}
        id="contents"
      >
        <h2
          className="font-headings text-2xl font-semibold"
          id="contents-heading"
        >
          In this story
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 md:text-lg">
          {sections.map((section) => (
            <li key={section._key}>
              <a
                className="text-lime-700 underline-offset-4 hover:underline dark:text-lime-400"
                href={`#${sectionId(section)}`}
              >
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}

/** A headed section of a long story, with photos inline in the text. */
export default function StorySection({
  section,
  content,
  showBackLink,
}: {
  section: StorySectionValue;
  content?: PortableTextValue | null;
  showBackLink?: boolean;
}) {
  const id = sectionId(section);
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className={`mx-auto flex max-w-7xl flex-col items-center px-4 pt-8 pb-4 lg:px-0 ${SCROLL_MARGIN}`}
      id={id}
    >
      <div className={PROSE}>
        <h2 id={`${id}-heading`}>{section.title}</h2>
      </div>
      {content ? (
        <CustomPortableText className="flow-root w-full" value={content} />
      ) : null}
      {showBackLink ? (
        <div className={PROSE}>
          <p className="text-sm md:text-base">
            <a href="#contents">Back to contents</a>
          </p>
        </div>
      ) : null}
    </section>
  );
}
