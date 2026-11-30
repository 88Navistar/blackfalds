import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";

import { SANITY_CACHE_TAG } from "@/sanity/lib/live";

/**
 * Called by a Sanity GROQ webhook whenever a document is published, changed or
 * deleted. Expires every cached Sanity query so the next visitor gets fresh
 * content, even if nobody was on the site when the change was published.
 *
 * Webhook setup (sanity.io/manage -> API -> Webhooks):
 *   URL:     https://www.blackfaldshistoricalsociety.com/api/revalidate
 *   Trigger: Create, Update, Delete; Filter: none (all documents)
 *   Secret:  the value of SANITY_REVALIDATE_SECRET in Vercel
 */
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return new Response("Missing SANITY_REVALIDATE_SECRET", { status: 500 });
  }

  // `true` waits for Content Lake to be consistent before revalidating.
  const { isValidSignature, body } = await parseBody<{ _type?: string }>(
    request,
    secret,
    true
  );
  if (!isValidSignature) {
    return new Response("Invalid signature", { status: 401 });
  }

  revalidateTag(SANITY_CACHE_TAG, { expire: 0 });

  return Response.json({ revalidated: true, type: body?._type ?? null });
}
