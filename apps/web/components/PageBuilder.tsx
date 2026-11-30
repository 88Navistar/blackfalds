"use client";

import type { StegaBranded } from "@sanity/client/stega";
import Link from "next/link";
import type { SanityDocument } from "next-sanity";
import { useOptimistic } from "next-sanity/hooks";

import BlockRenderer from "@/components/BlockRenderer";
import { studioUrl } from "@/sanity/lib/api";
import { dataAttr } from "@/sanity/lib/utils";
import type { GetResourcePageQueryResult } from "@/sanity.types";

type ResourcePage = StegaBranded<GetResourcePageQueryResult>;

type PageBuilderPageProps = {
  page: ResourcePage;
};

type PageBuilderSection = {
  _key: string;
  _type: string;
};

type PageData = {
  _id: string;
  _type: string;
  pageBuilder?: PageBuilderSection[];
};

/**
 * The PageBuilder component is used to render the blocks from the `pageBuilder` field in the Page type in your Sanity Studio.
 */

function renderSections(
  pageBuilderSections: PageBuilderSection[],
  page: ResourcePage
) {
  if (!page) {
    return null;
  }
  return (
    <div
      data-sanity={dataAttr({
        id: page._id,
        type: page._type,
        path: "pageBuilder",
      }).toString()}
    >
      {pageBuilderSections.map((block: any, index: number) => (
        <BlockRenderer
          block={block}
          index={index}
          key={block._key}
          pageId={page._id}
          pageType={page._type}
        />
      ))}
    </div>
  );
}

function renderEmptyState(page: ResourcePage) {
  if (!page) {
    return null;
  }
  return (
    <div className="container">
      <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
        This page has no content!
      </h1>
      <p className="mt-2 text-base text-gray-500">
        Open the page in Sanity Studio to add content.
      </p>
      <div className="mt-10 flex">
        <Link
          className="mr-6 flex items-center gap-2 rounded-full bg-black px-6 py-3 text-white transition-colors duration-200 hover:bg-red-500 focus:bg-cyan-500"
          href={`${studioUrl}/structure/intent/edit/template=resourcePage;type=resourcePage;path=pageBuilder;id=${page._id}`}
          rel="noopener noreferrer"
          target="_blank"
        >
          Add content to this page
        </Link>
      </div>
    </div>
  );
}

export default function PageBuilder({ page }: PageBuilderPageProps) {
  const pageBuilderSections = useOptimistic<
    PageBuilderSection[] | undefined,
    SanityDocument<PageData>
  >(page?.pageBuilder || [], (currentSections, action) => {
    // The action contains updated document data from Sanity
    // when someone makes an edit in the Studio

    // If the edit was to a different document, ignore it
    if (action.id !== page?._id) {
      return currentSections;
    }

    // If there are sections in the updated document, use them
    if (action.document.pageBuilder) {
      // Reconcile References. https://www.sanity.io/docs/enabling-drag-and-drop#ffe728eea8c1
      return action.document.pageBuilder.map(
        (section) =>
          currentSections?.find((s) => s._key === section?._key) || section
      );
    }

    // Otherwise keep the current sections
    return currentSections;
  });

  if (!page) {
    return renderEmptyState(page);
  }

  return pageBuilderSections && pageBuilderSections.length > 0
    ? renderSections(pageBuilderSections, page)
    : renderEmptyState(page);
}
