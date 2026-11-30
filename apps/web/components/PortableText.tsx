/**
 * This component uses Portable Text to render a post body.
 *
 * You can learn more about Portable Text on:
 * https://www.sanity.io/docs/block-content
 * https://github.com/portabletext/react-portabletext
 * https://portabletext.org/
 *
 */

import type { PortableTextComponents } from "next-sanity";
import { PortableText } from "next-sanity";
import type { ComponentProps } from "react";

import { Figure, FigureGallery } from "@/components/Figure";
import ResolvedLink from "@/components/ResolvedLink";

import { Citation } from "./Citation";

export default function CustomPortableText({
  className,
  value,
}: {
  className?: string;
  value: ComponentProps<typeof PortableText>["value"];
}) {
  const components: PortableTextComponents = {
    block: {
      h1: ({ children, value: block }) => (
        // Add an anchor to the h1
        <h1 className="group relative">
          {children}
          <a
            className="absolute top-0 bottom-0 left-0 -ml-6 flex items-center opacity-0 transition-opacity group-hover:opacity-100"
            href={`#${block._key}`}
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
              />
            </svg>
            <span className="sr-only">Link to this heading</span>
          </a>
        </h1>
      ),
      h2: ({ children, value: block }) => {
        // Add an anchor to the h2
        return (
          <h2 className="group relative">
            {children}
            <a
              className="absolute top-0 bottom-0 left-0 -ml-6 flex items-center opacity-0 transition-opacity group-hover:opacity-100"
              href={`#${block._key}`}
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              </svg>
              <span className="sr-only">Link to this heading</span>
            </a>
          </h2>
        );
      },
    },
    types: {
      figure: ({ value: figure }) => <Figure value={figure} />,
      figureGallery: ({ value: gallery }) => <FigureGallery value={gallery} />,
    },
    marks: {
      link: ({ children, value: link }) => (
        <ResolvedLink link={link}>{children}</ResolvedLink>
      ),
      citation: ({ children, value: citation }) => (
        <Citation value={citation}>{children}</Citation>
      ),
    },
  };

  return (
    <div
      className={[
        "prose prose-stone md:prose-lg dark:prose-invert prose-a:text-lime-600",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <PortableText components={components} value={value} />
    </div>
  );
}
