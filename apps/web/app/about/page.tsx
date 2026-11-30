import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import Script from "next/script";
import { Suspense } from "react";
import type { BreadcrumbList, WithContext } from "schema-dts";

import { ContainerMD } from "@/components/ContainerMD";
import CustomPortableText from "@/components/PortableText";
import type { DynamicFetchOptions } from "@/sanity/lib/live";
import { getDynamicFetchOptions, sanityFetch } from "@/sanity/lib/live";
import { aboutPageQuery } from "@/sanity/lib/queries";

const breadcrumbListAbout: WithContext<BreadcrumbList> = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.blackfaldshistoricalsociety.com/about",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: {
        name: "Home",
        "@type": "WebPage",
        "@id": "https://www.blackfaldshistoricalsociety.com/",
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "About",
      item: {
        name: "About",
        "@type": "WebPage",
        "@id": "https://www.blackfaldshistoricalsociety.com/about",
      },
    },
  ],
};
export const metadata: Metadata = {
  title: "About The Blackfalds Historical Society",
  description: "About the Blackfalds Historical Society",
};
export default async function AboutPage() {
  const { isEnabled: isDraftMode } = await draftMode();
  if (isDraftMode) {
    return (
      <Suspense fallback={<ContainerMD className="min-h-dvh py-16" />}>
        <DynamicAboutPage />
      </Suspense>
    );
  }
  return <CachedAboutPage perspective="published" stega={false} />;
}

async function DynamicAboutPage() {
  const { perspective, stega } = await getDynamicFetchOptions();
  return <CachedAboutPage perspective={perspective} stega={stega} />;
}

async function CachedAboutPage({ perspective, stega }: DynamicFetchOptions) {
  "use cache";
  const { data: aboutPage } = await sanityFetch({
    query: aboutPageQuery,
    perspective,
    stega,
  });
  if (!aboutPage) {
    notFound();
  }
  return (
    <>
      <Script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbListAbout),
        }}
        id="breadcrumb-list"
        type="application/ld+json"
      />
      <ContainerMD className="flex flex-col items-center py-16">
        <div className="max-w-prose">
          <h1 className="font-headings text-fluid-2xl md:text-fluid-2xl py-4 font-bold text-pretty">
            {aboutPage?.title}
          </h1>
          <p className="font-headings text-fluid-lg pb-4 text-pretty">
            {aboutPage?.description}
          </p>
          <CustomPortableText value={aboutPage?.content} />
        </div>
      </ContainerMD>
    </>
  );
}
