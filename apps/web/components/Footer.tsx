import { cacheLife } from "next/cache";

// Cached so the footer stays part of the prerendered page; refreshed daily so
// the year rolls over on New Year's Day.
// biome-ignore lint/suspicious/useAwait: "use cache" functions must be async.
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default function Footer() {
  return (
    <footer className="border-gold-500/50 border-t">
      <div className="mx-auto flex flex-col items-center justify-center border-t border-stone-950/50 py-4 md:py-12">
        <p className="py-4 text-center text-base font-semibold sm:text-base">
          &copy; <CurrentYear />{" "}
          <span>
            Blackfalds & Area Historical Society. All rights reserved.
          </span>
        </p>
        <p className="font-semibold">
          <a
            className="text-red-600"
            href="https://www.88create.ca"
            rel="noopener noreferrer"
            target="_blank"
          >
            Website Design by 88 Create Inc
          </a>
        </p>
      </div>
    </footer>
  );
}
