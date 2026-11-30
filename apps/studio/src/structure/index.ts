import { CogIcon } from "@sanity/icons/Cog";
import { HomeIcon } from "@sanity/icons/Home";
import { MarkerIcon } from "@sanity/icons/Marker";
import { MoonIcon } from "@sanity/icons/Moon";
import type { StructureBuilder, StructureResolver } from "sanity/structure";

/**
 * Studio sidebar. The four pages at the top are native singletons registered in
 * sanity.config.ts (`document.singletons`); `S.documentTypeListItems()` already
 * leaves singleton types out, so they appear only once.
 * Learn more: https://www.sanity.io/docs/studio/structure-introduction
 */

// Plugin-owned document types that shouldn't appear in the sidebar.
const HIDDEN_TYPES = new Set(["assist.instruction.context"]);

export const structure: StructureResolver = (S: StructureBuilder) =>
  S.list()
    .title("Website Content")
    .items([
      S.listItem().singleton("settings").title("Site Settings").icon(CogIcon),
      S.listItem()
        .singleton("homePageSingleton")
        .title("Home Page")
        .icon(HomeIcon),
      S.listItem().singleton("aboutPage").title("About Page").icon(MarkerIcon),
      S.listItem()
        .singleton("contactPage")
        .title("Contact Page")
        .icon(MoonIcon),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (listItem) => !HIDDEN_TYPES.has(listItem.getId() ?? "")
      ),
    ]);
