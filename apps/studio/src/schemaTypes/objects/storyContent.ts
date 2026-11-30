import { defineArrayMember, defineType } from "sanity";

import { textBlock } from "./blockContent";

/** Rich text with inline photos and photo grids, used by Story Section. */
export const storyContent = defineType({
  title: "Story Content",
  name: "storyContent",
  type: "array",
  of: [
    textBlock,
    defineArrayMember({ type: "figure" }),
    defineArrayMember({ type: "figureGallery" }),
  ],
});
