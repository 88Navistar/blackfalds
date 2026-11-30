import type { StegaBranded } from "@sanity/client/stega";
import Link from "next/link";

import PostsImage from "@/components/PostsImage";
import type { DynamicFetchOptions } from "@/sanity/lib/live";
import { sanityFetch } from "@/sanity/lib/live";
import {
  allPostsQuery,
  featuredPostsQuery,
  morePostsQuery,
  muralMediaQuery,
} from "@/sanity/lib/queries";
import type { AllPostsQueryResult } from "@/sanity.types";

import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader } from "./ui/card";

// Every post list query projects the same `postFields`, so they share one shape.
type PostCard = StegaBranded<AllPostsQueryResult[number]>;

const Post = ({ post }: { post: PostCard }) => {
  const { _id, title, slug, excerpt, coverImage, category } = post;

  return (
    <Card
      className="dark:bg-brawn-800/40 flex max-w-xl flex-col bg-stone-50 shadow-lg ring-2 ring-lime-900/20 dark:ring-lime-100/20"
      key={_id}
    >
      <Link
        className="transition-colors hover:text-red-500"
        href={`/projects/${slug}`}
      >
        {coverImage ? (
          <div className="bg-gold-100 dark:bg-gold-900 aspect-[16/9] w-full overflow-hidden rounded-t-lg">
            <div className="flex h-full items-center justify-center transition-all duration-300 hover:scale-105">
              <PostsImage image={coverImage} />
            </div>
          </div>
        ) : (
          <div className="bg-gold-100 dark:bg-gold-900 aspect-[16/9] w-full rounded-t-lg" />
        )}
      </Link>
      <div className="flex flex-1 flex-col">
        <CardHeader className="space-y-2">
          {category && (
            <Badge className="text-sm text-stone-200" variant="green">
              {category.name}
            </Badge>
          )}
          <h3 className="font-headings text-3xl font-semibold text-stone-900 dark:text-stone-100">
            <Link
              className="transition-colors hover:text-lime-600"
              href={`/projects/${slug}`}
            >
              {title}
            </Link>
          </h3>
        </CardHeader>

        <CardContent>
          <p className="line-clamp-3 text-sm leading-6 text-stone-700 dark:text-stone-300">
            {excerpt}
          </p>
        </CardContent>
      </div>
    </Card>
  );
};

const Posts = ({
  children,
  heading,
  subHeading,
}: {
  children: React.ReactNode;
  heading?: string;
  subHeading?: string;
  coverImage?: any;
}) => (
  <div>
    {heading && (
      <h2 className="font-headings text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
        {heading}
      </h2>
    )}
    {subHeading && (
      <p className="mt-2 text-lg leading-8 text-stone-700 dark:text-stone-300">
        {subHeading}
      </p>
    )}
    <div className="mt-6 space-y-12 border-t border-stone-800 pt-6 dark:border-stone-200">
      {children}
    </div>
  </div>
);

export async function MorePosts({
  skip,
  limit,
  perspective,
  stega,
}: { skip: string; limit: number } & DynamicFetchOptions) {
  "use cache";
  const { data } = await sanityFetch({
    query: morePostsQuery,
    params: { skip, limit },
    perspective,
    stega,
  });

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <div className="dark:bg-gold-900 mb-4 rounded-lg bg-stone-100/80 p-4 md:p-8">
      <Posts heading={`Recent Posts (${data?.length})`}>
        {data?.map((post) => (
          <Post key={post._id} post={post} />
        ))}
      </Posts>
    </div>
  );
}
export async function FeaturedPosts({
  perspective,
  stega,
}: DynamicFetchOptions) {
  "use cache";
  const { data } = await sanityFetch({
    query: featuredPostsQuery,
    perspective,
    stega,
  });

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <div className="dark:bg-gold-900 mb-4 rounded-lg bg-stone-100/80 p-4 md:p-8">
      <Posts
        heading="Featured Projects"
        subHeading="These are some of our favorite projects"
      >
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {data.map((post) => (
            <Post key={post._id} post={post} />
          ))}
        </div>
      </Posts>
    </div>
  );
}
export async function MuralMediaPosts({
  skip,
  perspective,
  stega,
}: { skip: string } & DynamicFetchOptions) {
  "use cache";
  const { data } = await sanityFetch({
    query: muralMediaQuery,
    params: { skip },
    perspective,
    stega,
  });
  if (!data || data.length === 0) {
    return null;
  }

  return (
    <div className="dark:bg-gold-900 mb-4 rounded-lg bg-stone-100/80 p-4 md:p-8">
      <Posts
        heading="Mural Media Projects"
        subHeading="More Mural Media Projects from the Iron Ridge Secondary Campus Mural"
      >
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {data.map((post) => (
            <Post key={post._id} post={post} />
          ))}
        </div>
      </Posts>
    </div>
  );
}
export async function AllPosts({ perspective, stega }: DynamicFetchOptions) {
  "use cache";
  const { data } = await sanityFetch({
    query: allPostsQuery,
    perspective,
    stega,
  });

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <div className="dark:bg-gold-900 mb-4 rounded-lg bg-stone-100/80 p-4 md:p-8">
      <Posts
        heading="All Projects"
        subHeading={`The Society's Projects ${data.length} `}
      >
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {data.map((post) => (
            <Post key={post._id} post={post} />
          ))}
        </div>
      </Posts>
    </div>
  );
}
