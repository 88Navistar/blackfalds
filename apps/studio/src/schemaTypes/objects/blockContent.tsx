import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * The text block (paragraphs, headings, citation and link annotations) shared
 * by `blockContent` and `storyContent`.
 */
export const textBlock = defineArrayMember({
  type: "block",
  marks: {
    annotations: [
      {
        title: "Citation",
        name: "citation",
        type: "object",
        fields: [
          {
            name: "citation",
            type: "reference",
            to: [{ type: "source" }],
          },
        ],
      },
      {
        name: "link",
        type: "object",
        title: "Link",
        fields: [
          defineField({
            name: "linkType",
            title: "Link Type",
            type: "string",
            initialValue: "href",
            options: {
              list: [
                { title: "URL", value: "href" },
                { title: "Page", value: "staticpage" },
                { title: "Project", value: "project" },
                { title: "Resources", value: "resourcePage" },
                { title: "Email", value: "mail" },
              ],
              layout: "radio",
            },
          }),
          defineField({
            name: "href",
            title: "URL",
            type: "url",
            hidden: ({ parent }) => parent?.linkType !== "href",
          }),
          defineField({
            name: "staticpage",
            title: "Page",
            type: "string",
            options: {
              list: [
                { title: "Home", value: "/" },
                { title: "About", value: "/about" },
                { title: "Contact", value: "/contact" },
                { title: "Projects", value: "/projects" },
              ],
            },
            hidden: ({ parent }) => parent?.linkType !== "staticpage",
          }),
          defineField({
            name: "project",
            title: "Project",
            type: "reference",
            to: [{ type: "post" }],
            hidden: ({ parent }) => parent?.linkType !== "project",
          }),
          defineField({
            name: "resourcePage",
            title: "Resources",
            type: "reference",
            to: [{ type: "resourcePage" }],
            hidden: ({ parent }) => parent?.linkType !== "resourcePage",
          }),
          defineField({
            name: "mail",
            title: "Email",
            type: "string",
            hidden: ({ parent }) => parent?.linkType !== "mail",
          }),
          defineField({
            name: "openInNewTab",
            title: "Open in new tab",
            type: "boolean",
            initialValue: false,
          }),
        ],
      },
    ],
  },
});

/**
 * Rich text (text only) used across the Studio. Reuse it in a field with
 * `type: "blockContent"`. For text with inline photos, use `storyContent`.
 *
 * Learn more: https://www.sanity.io/docs/block-content
 */
export const blockContent = defineType({
  title: "Block Content",
  name: "blockContent",
  type: "array",
  of: [textBlock],
});
