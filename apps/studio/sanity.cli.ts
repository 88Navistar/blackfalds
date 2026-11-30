/**
 * Sanity CLI Configuration
 * This file configures the Sanity CLI tool with project-specific settings
 * and customizes the Vite bundler configuration.
 * Learn more: https://www.sanity.io/docs/cli
 */

import { defineCliConfig } from "sanity/cli";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || "<your project ID>";
const dataset = process.env.SANITY_STUDIO_DATASET || "production";

export default defineCliConfig({
  api: {
    projectId,
    dataset,
  },
  studioHost: process.env.SANITY_STUDIO_STUDIO_HOST || "", // Visit https://www.sanity.io/docs/environment-variables to learn more about using environment variables for local & production.
  deployment: {
    appId: "wihie0asexbsp9gmrpd5t877",
    autoUpdates: true,
  },
  // Types for the web app's GROQ queries. Run `pnpm typegen` from the repo root:
  // it extracts this Studio's schema to ./schema.json, then writes the types into the web app.
  typegen: {
    path: [
      "../web/app/**/*.{ts,tsx}",
      "../web/components/**/*.{ts,tsx}",
      "../web/sanity/**/*.{ts,tsx}",
    ],
    schema: "./schema.json",
    generates: "../web/sanity.types.ts",
    overloadClientMethods: true,
    // Prettier is not used in this repo; the typegen script formats the output with Biome.
    formatGeneratedCode: false,
  },
});
