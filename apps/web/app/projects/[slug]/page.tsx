import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import type { Article, BreadcrumbList, WithContext } from "schema-dts";

import Avatar from "@/components/Avatar";
import { ContainerMD } from "@/components/ContainerMD";
import CoverImage from "@/components/CoverImage";
import Modules from "@/components/modules/index";
import { MorePosts, MuralMediaPosts } from "@/components/Posts";
import { SITE_URL } from "@/lib/site";
import type { DynamicFetchOptions } from "@/sanity/lib/live";
import {
  getDynamicFetchOptions,
  sanityFetch,
  sanityFetchMetadata,
  sanityFetchStaticParams,
} from "@/sanity/lib/live";
import { postPagesSlugs, postQuery } from "@/sanity/lib/queries";
import { resolveOpenGraphImage, urlForImage } from "@/sanity/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

const MURAL_CATEGORIES = new Set(["mural-media", "iron-ridge-mural"]);

/**
 * Prerender every published project at build time. Projects published later
 * render on demand, showing ./loading.tsx while they do.
 */
export async function generateStaticParams() {
  const { data } = await sanityFetchStaticParams({ query: postPagesSlugs });
  return data;
}

export async function generateMetadata(
  props: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const [{ slug }, { perspective }] = await Promise.all([
    props.params,
    getDynamicFetchOptions(),
  ]);
  const { data: post } = await sanityFetchMetadata({
    query: postQuery,
    params: { slug },
    perspective,
  });
  const previousImages = (await parent).openGraph?.images || [];
  const ogImage = resolveOpenGraphImage(post?.coverImage);

  return {
    authors:
      post?.author?.firstName && post?.author?.lastName
        ? [{ name: `${post.author.firstName} ${post.author.lastName}` }]
        : [],
    title: post?.title,
    description: post?.excerpt,
    openGraph: {
      images: ogImage ? [ogImage, ...previousImages] : previousImages,
    },
  } satisfies Metadata;
}

// With a sibling loading.tsx, the page can await params and the draft-mode
// options directly (no extra <Suspense> layer needed).
export default async function PostPage(props: Props) {
  const [{ slug }, { perspective, stega }] = await Promise.all([
    props.params,
    getDynamicFetchOptions(),
  ]);
  return <CachedPostPage perspective={perspective} slug={slug} stega={stega} />;
}

async function CachedPostPage({
  slug,
  perspective,
  stega,
}: { slug: string } & DynamicFetchOptions) {
  "use cache";
  const { data: post } = await sanityFetch({
    query: postQuery,
    params: { slug },
    perspective,
    stega,
  });

  if (!post?._id) {
    notFound();
  }

  const url = `${SITE_URL}/projects/${post.slug}`;
  const authorName =
    post.author?.firstName && post.author?.lastName
      ? `${post.author.firstName} ${post.author.lastName}`
      : "Judy Carleton";

  const blogPosting: WithContext<Article> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    datePublished: post.date,
    dateModified: post._updatedAt,
    about: post.excerpt || "",
    articleBody: post.bodyText,
    image: urlForImage(post.coverImage)?.url(),
    author: {
      "@type": "Person",
      name: authorName,
    },
    publisher: {
      "@type": "Organization",
      name: "Blackfalds Historical Society",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logos/BAHS-logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };

  const breadcrumbList: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": url,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: { name: "Home", "@type": "WebPage", "@id": SITE_URL },
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: {
          name: "Projects",
          "@type": "WebPage",
          "@id": `${SITE_URL}/projects`,
        },
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: { name: post.title, "@type": "WebPage", "@id": url },
      },
    ],
  };

  const isMuralPost = MURAL_CATEGORIES.has(post.category?.slug?.current ?? "");

  return (
    <>
      <Script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPosting) }}
        id="blog-posting"
        type="application/ld+json"
      />
      <Script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbList) }}
        id="breadcrumb-list-project-slug"
        type="application/ld+json"
      />
      <div className="dark:bg-brawn-950 flow-root bg-stone-50 px-2">
        <div className="my-12 space-y-12 lg:my-24">
          <div className="space-y-6">
            <ContainerMD className="space-y-6 border-b border-gray-100 pb-6">
              <h2 className="font-headings text-fluid-xl font-bold tracking-tight sm:text-5xl lg:text-7xl">
                {post.title}
              </h2>
              <div className="flex items-center gap-4">
                {post.author?.firstName && post.author.lastName ? (
                  <Avatar date={post.date} person={post.author} />
                ) : null}
              </div>
            </ContainerMD>
            <article className="space-y-6">
              <CoverImage image={post.coverImage} priority />
              <section>
                {post.modules ? <Modules modules={post.modules} /> : null}
              </section>
            </article>
          </div>
        </div>
        <div className="bg-gold-100 dark:bg-gold-900 border-t border-gray-100">
          <ContainerMD className="my-12 grid gap-12 lg:my-24">
            <aside>
              {isMuralPost ? (
                <MuralMediaPosts
                  perspective={perspective}
                  skip={post._id}
                  stega={stega}
                />
              ) : (
                <MorePosts
                  limit={2}
                  perspective={perspective}
                  skip={post._id}
                  stega={stega}
                />
              )}
            </aside>
          </ContainerMD>
        </div>
      </div>
    </>
  );
}
