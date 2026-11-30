/**
 * Sanity Studio configuration.
 * Learn more: https://www.sanity.io/docs/configuration
 */

import { assist } from "@sanity/assist";
import { visionTool } from "@sanity/vision";
import { defineConfig, defineSingleton } from "sanity";
import {
  defineDocuments,
  defineLocations,
  presentationTool,
} from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { unsplashImageAsset } from "sanity-plugin-asset-source-unsplash";
import { schemaTypes } from "./src/schemaTypes";
import { structure } from "./src/structure";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || "8alr61oi";
const dataset = process.env.SANITY_STUDIO_DATASET || "production";

const SITE_URL = "https://www.blackfaldshistoricalsociety.com";
const LOCAL_SITE_URL = "http://localhost:3000";

// The site the Presentation tool previews: the local Next.js dev server while
// running `sanity dev`, the live site in the deployed Studio. Override with
// SANITY_STUDIO_PREVIEW_URL (e.g. to preview a Vercel preview deployment).
const previewUrl =
  process.env.SANITY_STUDIO_PREVIEW_URL ||
  (process.env.NODE_ENV === "production" ? SITE_URL : LOCAL_SITE_URL);

const homeLocation = { title: "Home", href: "/" };
const projectsLocation = { title: "Projects", href: "/projects" };

export default defineConfig({
  name: "default",
  title: "Blackfalds Historical Society",

  projectId,
  dataset,

  plugins: [
    // Visual editing: https://www.sanity.io/docs/visual-editing/configuring-the-presentation-tool
    presentationTool({
      previewUrl: {
        initial: previewUrl,
        previewMode: {
          enable: "/api/draft-mode/enable",
        },
      },
      resolve: {
        // Which document to open for a given page of the site.
        mainDocuments: defineDocuments([
          { route: "/", type: "homePageSingleton" },
          { route: "/about", type: "aboutPage" },
          { route: "/contact", type: "contactPage" },
          {
            route: "/projects/:slug",
            filter: `_type == "post" && slug.current == $slug`,
          },
          {
            route: "/resources/:slug",
            filter: `_type == "resourcePage" && slug.current == $slug`,
          },
        ]),
        // Where each document appears on the site ("Used on" links).
        locations: {
          settings: defineLocations({
            message: "This document is used on every page",
            tone: "positive",
          }),
          homePageSingleton: defineLocations({
            locations: [homeLocation],
          }),
          aboutPage: defineLocations({
            locations: [{ title: "About", href: "/about" }],
          }),
          contactPage: defineLocations({
            locations: [{ title: "Contact", href: "/contact" }],
          }),
          post: defineLocations({
            select: { title: "title", slug: "slug.current" },
            resolve: (doc) => ({
              locations: [
                ...(doc?.slug
                  ? [
                      {
                        title: doc.title || "Untitled",
                        href: `/projects/${doc.slug}`,
                      },
                    ]
                  : []),
                projectsLocation,
                homeLocation,
              ],
            }),
          }),
          resourcePage: defineLocations({
            select: { name: "name", slug: "slug.current" },
            resolve: (doc) => ({
              locations: doc?.slug
                ? [
                    {
                      title: doc.name || "Untitled",
                      href: `/resources/${doc.slug}`,
                    },
                  ]
                : [],
            }),
          }),
        },
      },
    }),
    structureTool({ structure }),
    unsplashImageAsset(),
    assist(),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },

  document: {
    // Native singletons (Studio 6.24+): one fixed document each. Studio keeps them
    // out of every "create" menu and removes the Duplicate action.
    // https://www.sanity.io/docs/studio/create-a-link-to-a-single-edit-page-in-your-main-document-type-list
    singletons: [
      // The settings document predates this setup and uses the id "siteSettings".
      defineSingleton({
        id: "settings",
        documentId: "siteSettings",
        schemaType: "settings",
        title: "Site Settings",
      }),
      "homePageSingleton",
      "aboutPage",
      "contactPage",
    ],
  },
});
