import type { Metadata } from "next";
import { draftMode } from "next/headers";
import Script from "next/script";
import { Suspense } from "react";
import type { BreadcrumbList, WithContext } from "schema-dts";

import Books from "@/components/Books";
import { ContainerMD } from "@/components/ContainerMD";
import { AllPosts, FeaturedPosts } from "@/components/Posts";
import type { DynamicFetchOptions } from "@/sanity/lib/live";
import { getDynamicFetchOptions } from "@/sanity/lib/live";
export const metadata: Metadata = {
  title: "Projects and Initiatives",
  description:
    "A collection of projects and initiatives by the Blackfalds & Area Historical Society.",
};
const breadcrumbList = (): WithContext<BreadcrumbList> => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.blackfaldshistoricalsociety.com/projects",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: {
        name: "Home",
        "@type": "WebPage",
        "@id": "https://www.blackfaldshistoricalsociety.com",
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Projects",
      item: {
        name: "Projects",
        "@type": "WebPage",
        "@id": "https://www.blackfaldshistoricalsociety.com/projects",
      },
    },
  ],
});
export default async function ProjectsPage() {
  const { isEnabled: isDraftMode } = await draftMode();
  return (
    <>
      <Script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbList()) }}
        id="breadcrumb-list-project-page"
        type="application/ld+json"
      />
      <ContainerMD className="flex flex-col items-center pt-16">
        <div className="max-w-prose">
          <h1 className="font-headings text-fluid-2xl md:text-fluid-2xl py-4 font-bold text-pretty">
            Projects and Initiatives
          </h1>
          <p className="font-headings text-fluid-lg pb-4 text-pretty">
            A collection of projects and initiatives by the Blackfalds & Area
            Historical Society.
          </p>
        </div>
        <aside className="space-y-12 py-12 sm:py-20">
          {isDraftMode ? (
            <Suspense fallback={null}>
              <DynamicProjectLists />
            </Suspense>
          ) : (
            <ProjectLists perspective="published" stega={false} />
          )}
        </aside>
      </ContainerMD>
    </>
  );
}

async function DynamicProjectLists() {
  const { perspective, stega } = await getDynamicFetchOptions();
  return <ProjectLists perspective={perspective} stega={stega} />;
}

// Each list is its own cached component (components/Posts.tsx, Books.tsx).
function ProjectLists({ perspective, stega }: DynamicFetchOptions) {
  return (
    <>
      <FeaturedPosts perspective={perspective} stega={stega} />
      <Books perspective={perspective} stega={stega} />
      <AllPosts perspective={perspective} stega={stega} />
    </>
  );
}
