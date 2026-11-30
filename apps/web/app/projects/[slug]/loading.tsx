import { ContainerMD } from "@/components/ContainerMD";

// Shown while a project that wasn't prerendered (or a draft preview) renders.
export default function Loading() {
  return (
    <div aria-busy className="dark:bg-brawn-950 bg-stone-50 px-2">
      <ContainerMD className="my-12 space-y-6 lg:my-24">
        <div className="h-12 w-3/4 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
        <div className="aspect-video w-full animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      </ContainerMD>
    </div>
  );
}
