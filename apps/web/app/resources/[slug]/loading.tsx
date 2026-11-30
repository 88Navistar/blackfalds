import { ContainerMD } from "@/components/ContainerMD";

// Shown while a resource page that wasn't prerendered (or a draft preview) renders.
export default function Loading() {
  return (
    <ContainerMD aria-busy>
      <div className="mt-12 h-10 w-1/2 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      <div className="mt-8 h-64 w-full animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
    </ContainerMD>
  );
}
