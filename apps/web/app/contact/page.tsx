import { stegaClean } from "@sanity/client/stega";
import type { Metadata } from "next";
import { draftMode } from "next/headers";
import Image from "next/image";
import Script from "next/script";
import { Suspense } from "react";
import type { BreadcrumbList, WithContext } from "schema-dts";

import { ContainerMD } from "@/components/ContainerMD";
import CustomPortableText from "@/components/PortableText";
import type { DynamicFetchOptions } from "@/sanity/lib/live";
import { getDynamicFetchOptions, sanityFetch } from "@/sanity/lib/live";
import { contactPageQuery } from "@/sanity/lib/queries";
import { urlForImage } from "@/sanity/lib/utils";

const breadcrumbListContact: WithContext<BreadcrumbList> = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.blackfaldshistoricalsociety.com/contact",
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
      name: "Contact",
      item: {
        name: "Contact",
        "@type": "WebPage",
        "@id": "https://www.blackfaldshistoricalsociety.com/contact",
      },
    },
  ],
};
export const metadata: Metadata = {
  title: "Contact The Blackfalds Historical Society",
  description: "Contact the Blackfalds Historical Society",
};
export default async function ContactPage() {
  const { isEnabled: isDraftMode } = await draftMode();
  if (isDraftMode) {
    return (
      <Suspense fallback={<ContainerMD className="min-h-dvh py-16" />}>
        <DynamicContactPage />
      </Suspense>
    );
  }
  return <CachedContactPage perspective="published" stega={false} />;
}

async function DynamicContactPage() {
  const { perspective, stega } = await getDynamicFetchOptions();
  return <CachedContactPage perspective={perspective} stega={stega} />;
}

async function CachedContactPage({ perspective, stega }: DynamicFetchOptions) {
  "use cache";
  const { data: contactPage } = await sanityFetch({
    query: contactPageQuery,
    perspective,
    stega,
  });
  return (
    <>
      <Script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbListContact),
        }}
        id="breadcrumb-list"
        type="application/ld+json"
      />
      <ContainerMD className="flex flex-col items-center py-16">
        <div className="max-w-prose">
          <h1 className="font-headings text-fluid-2xl md:text-fluid-2xl py-4 font-bold text-pretty">
            {contactPage?.title}
          </h1>
          <p className="font-headings text-fluid-lg pb-4 text-pretty">
            {contactPage?.description || ""}
          </p>
        </div>
        <div className="space-x-4 md:flex">
          <div className="flex-1">
            <CustomPortableText value={contactPage?.content} />
          </div>
          <div className="flex-shrink-0 md:max-w-[40%]">
            <Image
              alt={stegaClean(contactPage?.image?.alt || "")}
              className="rounded-lg"
              height={
                contactPage?.image?.asset?.metadata?.dimensions?.height || 0
              }
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              src={urlForImage(contactPage?.image)?.url() || ""}
              width={
                contactPage?.image?.asset?.metadata?.dimensions?.width || 0
              }
            />
          </div>
        </div>
      </ContainerMD>
    </>
  );
}
