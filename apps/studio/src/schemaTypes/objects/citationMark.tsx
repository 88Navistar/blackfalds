import type { BlockAnnotationProps } from "sanity";
import { defineField, defineType } from "sanity";

interface CitationValue {
  citation?: { citationNumber?: number };
}

export const citationMark = defineType({
  name: "citationMark",
  title: "Citation",
  type: "object",
  fields: [
    defineField({
      name: "citation",
      title: "Citation",
      type: "reference",
      to: [{ type: "source" }], // Reference to your source document type
    }),
  ],
  components: {
    annotation: ({ value, children }: BlockAnnotationProps) => (
      <span className="inline-flex items-baseline">
        {children}
        <sup className="ml-0.5 text-sm text-stone-500">
          [{(value as CitationValue).citation?.citationNumber}]
        </sup>
      </span>
    ),
  },
});
