import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import type { BreadcrumbList, WithContext } from "schema-dts";

import { ContainerMD } from "@/components/ContainerMD";
import PageBuilderPage from "@/components/PageBuilder";
import { SITE_URL } from "@/lib/site";
import type { DynamicFetchOptions } from "@/sanity/lib/live";
import {
  getDynamicFetchOptions,
  sanityFetch,
  sanityFetchMetadata,
  sanityFetchStaticParams,
} from "@/sanity/lib/live";
import { getResourcePageQuery, resourcePagesSlugs } from "@/sanity/lib/queries";

interface Props {
  params: Promise<{ slug: string }>;
}

/**
 * Prerender every resource page at build time. Pages published later render
 * on demand, showing ./loading.tsx while they do.
 */
export async function generateStaticParams() {
  const { data } = await sanityFetchStaticParams({ query: resourcePagesSlugs });
  return data;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const [{ slug }, { perspective }] = await Promise.all([
    props.params,
    getDynamicFetchOptions(),
  ]);
  const { data: page } = await sanityFetchMetadata({
    query: getResourcePageQuery,
    params: { slug },
    perspective,
  });

  return {
    title: page?.name,
    description: page?.heading,
  } satisfies Metadata;
}

export default async function ResourcePage(props: Props) {
  const [{ slug }, { perspective, stega }] = await Promise.all([
    props.params,
    getDynamicFetchOptions(),
  ]);
  return (
    <CachedResourcePage perspective={perspective} slug={slug} stega={stega} />
  );
}

async function CachedResourcePage({
  slug,
  perspective,
  stega,
}: { slug: string } & DynamicFetchOptions) {
  "use cache";
  const { data: resourcePage } = await sanityFetch({
    query: getResourcePageQuery,
    params: { slug },
    perspective,
    stega,
  });

  if (!resourcePage?._id) {
    notFound();
  }

  const url = `${SITE_URL}/resources/${resourcePage.slug?.current}`;
  const breadcrumbList: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": url,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: { name: "Home", "@type": "WebPage", "@id": `${SITE_URL}/` },
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Resources",
        item: {
          name: "Resources",
          "@type": "WebPage",
          "@id": `${SITE_URL}/resources`,
        },
      },
      {
        "@type": "ListItem",
        position: 3,
        name: resourcePage.name,
        item: { name: resourcePage.name, "@type": "WebPage", "@id": url },
      },
    ],
  };

  return (
    <>
      <Script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbList) }}
        id="breadcrumb-list-resource-slug"
        type="application/ld+json"
      />
      <ContainerMD>
        <h1 className="pt-12 text-4xl font-bold">{resourcePage.name}</h1>
        <PageBuilderPage page={resourcePage} />
      </ContainerMD>
    </>
  );
}
