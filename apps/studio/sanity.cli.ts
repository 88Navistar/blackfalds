/**
 * Sanity CLI configuration (dev, build, deploy, typegen).
 * Learn more: https://www.sanity.io/docs/cli-reference/cli-config
 */

import { defineCliConfig } from "sanity/cli";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || "8alr61oi";
const dataset = process.env.SANITY_STUDIO_DATASET || "production";

export default defineCliConfig({
  api: {
    projectId,
    dataset,
  },
  // The hosted Studio this repo deploys to (`pnpm deploy:studio`). The appId
  // replaces the old `studioHost` setting.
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
