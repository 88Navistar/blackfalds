import "./globals.css";

import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Crimson_Pro, Inter } from "next/font/google";
import { draftMode } from "next/headers";
import { toPlainText } from "next-sanity";
import { VisualEditing } from "next-sanity/visual-editing";
import { Toaster } from "sonner";

import DraftModeToast from "@/components/DraftModeToast";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { TailwindIndicator } from "@/components/TailwindIndicator";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import {
  getDynamicFetchOptions,
  SanityLive,
  sanityFetchMetadata,
} from "@/sanity/lib/live";
import { settingsQuery } from "@/sanity/lib/queries";
import { resolveOpenGraphImage } from "@/sanity/lib/utils";

import { handleError } from "./client-utils";
import { ThemeProvider } from "./providers";

/**
 * Site-wide metadata from the Settings singleton.
 * https://nextjs.org/docs/app/api-reference/functions/generate-metadata#generatemetadata-function
 */
export async function generateMetadata(): Promise<Metadata> {
  const { perspective } = await getDynamicFetchOptions();
  const { data: settings } = await sanityFetchMetadata({
    query: settingsQuery,
    perspective,
  });
  const title = settings?.title || SITE_NAME;
  const description = settings?.description
    ? toPlainText(settings.description)
    : SITE_DESCRIPTION;

  const ogImage = resolveOpenGraphImage(settings?.ogImage);
  let metadataBase = new URL(SITE_URL);
  try {
    if (settings?.ogImage?.metadataBase) {
      metadataBase = new URL(settings.ogImage.metadataBase);
    }
  } catch {
    // Keep the default if the stored URL is invalid.
  }
  return {
    metadataBase,
    title: {
      template: `%s | ${title}`,
      default: title,
    },
    description,
    openGraph: {
      images: ogImage ? [ogImage] : [],
    },
  };
}

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});
const crimson = Crimson_Pro({
  variable: "--font-headings",
  subsets: ["latin"],
  display: "swap",
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isEnabled: isDraftMode } = await draftMode();

  return (
    <html
      className={`${inter.variable} ${crimson.variable} text-stone-900 dark:text-stone-100`}
      lang="en"
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          disableTransitionOnChange
          enableSystem
        >
          {/* Reserves the header's full height (components/Header.tsx). */}
          <section className="min-h-screen pt-16 md:pt-24">
            {/* Renders the toasts from app/client-utils.ts and DraftModeToast. */}
            <Toaster />
            {isDraftMode ? (
              <>
                <DraftModeToast />
                <VisualEditing />
              </>
            ) : null}
            {/* Keeps cached Sanity content fresh. Render exactly once. */}
            <SanityLive includeDrafts={isDraftMode} onError={handleError} />

            <Header />
            <main className="mx-auto max-w-screen overflow-x-hidden">
              {children}
              <TailwindIndicator />
            </main>
            <Footer />
          </section>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
