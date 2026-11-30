"use server";

import { draftMode } from "next/headers";

export async function disableDraftMode() {
  await Promise.allSettled([
    (await draftMode()).disable(),
    // Short delay so the "Disabling draft mode..." toast is visible.
    new Promise((resolve) => setTimeout(resolve, 1000)),
  ]);
}
