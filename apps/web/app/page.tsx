import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import Script from "next/script";
import { Suspense } from "react";
import type { Organization, WithContext } from "schema-dts";

import { ContainerMD } from "@/components/ContainerMD";
import HistoricalTimeline from "@/components/HistoricalTimeline";
import CarouselOne from "@/components/modules/carousel-one";
import HeroSection from "@/components/modules/heros/HeroSection";
import { AllPosts } from "@/components/Posts";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import type { DynamicFetchOptions } from "@/sanity/lib/live";
import { getDynamicFetchOptions, sanityFetch } from "@/sanity/lib/live";
import { homePageSingletonQuery } from "@/sanity/lib/queries";

const organization: WithContext<Organization> = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logos/BAHS-logo.png`,
  },
};

// Page -> Dynamic -> Cached: the published page is prerendered and cached; draft
// mode resolves the preview perspective inside <Suspense>.
export default async function HomePage() {
  const { isEnabled: isDraftMode } = await draftMode();
  if (isDraftMode) {
    return (
      <Suspense fallback={<div className="min-h-dvh" />}>
        <DynamicHomePage />
      </Suspense>
    );
  }
  return <CachedHomePage perspective="published" stega={false} />;
}

async function DynamicHomePage() {
  const { perspective, stega } = await getDynamicFetchOptions();
  return <CachedHomePage perspective={perspective} stega={stega} />;
}

async function CachedHomePage({ perspective, stega }: DynamicFetchOptions) {
  "use cache";
  const { data: homePage } = await sanityFetch({
    query: homePageSingletonQuery,
    perspective,
    stega,
  });

  if (!homePage) {
    notFound();
  }

  return (
    <>
      <Script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        id="organization"
        type="application/ld+json"
      />
      <div className="min-h-dvh">
        <HeroSection hero={homePage.hero} />
        {homePage.carouselOne ? (
          <div className="bg-gold-200 dark:bg-gold-800 w-full py-4">
            <CarouselOne block={homePage.carouselOne} />
          </div>
        ) : null}
        {homePage.historicalFacts && homePage.historicalFacts.length > 0 && (
          <section className="py-12">
            <HistoricalTimeline
              historicalFacts={
                homePage.historicalFacts as {
                  year: number;
                  title: string;
                  snippet: string;
                }[]
              }
            />
          </section>
        )}
        <div className="bg-gold-200 dark:bg-gold-800">
          <ContainerMD className="">
            <aside className="py-12 sm:py-20">
              <AllPosts perspective={perspective} stega={stega} />
            </aside>
          </ContainerMD>
        </div>
      </div>
    </>
  );
}
