import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { defineField, defineType } from "sanity";

/**
 * A headed section of a long story, with photos inline in the text. When a
 * project has two or more, the site lists them as jump links at the top.
 */
export const storySection = defineType({
  name: "storySection",
  title: "Story Section",
  type: "object",
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: "title",
      title: "Heading",
      type: "string",
      description: "Shown on the page and in the jump links.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "anchor",
      title: "Link anchor",
      type: "slug",
      description:
        "The #anchor for linking to this section, e.g. /projects/burbank#mckenzie. Generated from the heading if left blank.",
      options: {
        source: (_doc, { parent }) =>
          (parent as { title?: string }).title ?? "",
        maxLength: 40,
      },
    }),
    defineField({
      name: "content",
      title: "Content",
      type: "storyContent",
    }),
  ],
  preview: {
    select: { title: "title", anchor: "anchor.current" },
    prepare: ({ title, anchor }) => ({
      title: title || "Story Section",
      subtitle: anchor ? `#${anchor}` : "Story Section",
    }),
  },
});
