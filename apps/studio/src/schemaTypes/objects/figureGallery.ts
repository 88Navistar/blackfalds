import { ImagesIcon } from "@sanity/icons/Images";
import { defineArrayMember, defineField, defineType } from "sanity";

/** Two or more captioned photos side by side, inline in `storyContent`. */
export const figureGallery = defineType({
  name: "figureGallery",
  title: "Photo grid",
  type: "object",
  icon: ImagesIcon,
  fields: [
    defineField({
      name: "images",
      title: "Photos",
      type: "array",
      of: [defineArrayMember({ type: "figure" })],
      validation: (rule) => rule.min(2),
    }),
  ],
  preview: {
    select: { images: "images", media: "images.0.image" },
    prepare: ({ images, media }) => ({
      title: "Photo grid",
      subtitle: `${Array.isArray(images) ? images.length : 0} photos`,
      media,
    }),
  },
});
