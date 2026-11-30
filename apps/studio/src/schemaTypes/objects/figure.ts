import { ImageIcon } from "@sanity/icons/Image";
import { defineField, defineType } from "sanity";

/**
 * A photo with a caption and a credit, placed inline in `storyContent`.
 * The site shows the caption under the photo in smaller text, with the
 * credit in italics.
 */
export const figure = defineType({
  name: "figure",
  title: "Photo",
  type: "object",
  icon: ImageIcon,
  fields: [
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "alt",
      title: "Alternative text",
      type: "string",
      description:
        "Describe the photo for screen readers and search engines. Leave blank to use the caption.",
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "credit",
      title: "Credit",
      type: "string",
      description: "The photo source, for example: Red Deer Archives P4141",
    }),
    defineField({
      name: "layout",
      title: "Layout",
      type: "string",
      description:
        "Full width spans the text column. Centered suits tall or square photos. Left or right puts the photo beside the text that follows it, so use them before a long paragraph. Phones always show photos full width.",
      options: {
        list: [
          { title: "Full width", value: "full" },
          { title: "Centered, narrower", value: "narrow" },
          { title: "Left", value: "left" },
          { title: "Right", value: "right" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "full",
      // Photos inside a photo grid always fill their cell.
      hidden: ({ path }) => path.includes("images"),
    }),
  ],
  preview: {
    select: { caption: "caption", credit: "credit", media: "image" },
    prepare: ({ caption, credit, media }) => ({
      title: caption || "Photo",
      subtitle: credit,
      media,
    }),
  },
});
