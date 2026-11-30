# AGENTS.md

Guide for AI coding agents working in this repo. The README covers setup and deployment for humans.

## Layout

pnpm 12 + Turborepo monorepo.

- `apps/web`: Next.js 16 site. Uses the App Router, Cache Components, next-sanity 13 and Tailwind 4.
- `apps/studio`: Sanity Studio 6.
- `packages/typescript-config`: shared tsconfig presets.

Run commands from the repo root:

| Command                   | Purpose                                |
| ------------------------- | -------------------------------------- |
| `pnpm dev`                | Run the site and the Studio            |
| `pnpm build`              | Build both apps                        |
| `pnpm check` / `pnpm fix` | Lint and format (Ultracite + Biome)    |
| `pnpm check-types`        | Type-check (TypeScript 7)              |
| `pnpm typegen`            | Regenerate the Sanity schema and types |

CI (`.github/workflows/ci.yml`) runs check, check-types, a typegen freshness check, and the Studio build. Vercel builds the web app.

If the global pnpm can't switch to the pinned version, prefix commands with `corepack` (`corepack pnpm install`).

`motion-plus` (`@motionplus/core`) installs from Motion's private registry. The token is in pnpm's user-level config, not the repo (README › Motion+). If an install fails with a 401 for `@motionplus/core`, that config is missing. Never print or commit `MOTION_TOKEN`.

## Next.js

The docs for the installed Next.js version are in `apps/web/node_modules/next/dist/docs/`. Read the relevant guide before writing Next.js code. APIs have moved since most training data was written: Cache Components, `proxy.ts`, and async `params`/`cookies`.

## Fetching Sanity data (apps/web)

Every page uses next-sanity with Cache Components. The helpers live in `apps/web/sanity/lib/live.ts`.

- **Where to fetch.** Call `sanityFetch` only inside a `"use cache"` component, and always pass it `perspective` and `stega` as props. Never hardcode them in page code.
- **Page → Dynamic → Cached.**
  - The page awaits `draftMode()`.
  - Outside draft mode, it renders `<Cached perspective="published" stega={false} />`.
  - In draft mode, it renders `<Suspense><Dynamic /></Suspense>`. `Dynamic` calls `getDynamicFetchOptions()` and passes the result to `Cached`.
  - Only the cached layer has `"use cache"`.
- **`[slug]` routes** have a sibling `loading.tsx`, so their page can await `params` and `getDynamicFetchOptions()` directly.
- **`generateStaticParams`** uses `sanityFetchStaticParams`.
- **`generateMetadata`, the sitemap and other metadata routes** use `sanityFetchMetadata`.
- **Root layout.** Render exactly one `<SanityLive includeDrafts={isDraftMode} />` and one `<VisualEditing />`, both in `app/layout.tsx`.
- **Cache tag.** Every fetch is tagged `sanity` (`SANITY_CACHE_TAG`). The signed webhook route `app/api/revalidate/route.ts` expires that tag when content changes.
- **Typing fetched data.** Props that receive `sanityFetch` data should be typed `StegaBranded<QueryResult>` (from `@sanity/client/stega`). Run strings through `stegaClean()` before using them in logic, such as enum checks or class names.
- **Deterministic rendering.** Under Cache Components, bare `new Date()` or `Math.random()` in a render breaks prerendering. Put them in a small `"use cache"` component with `cacheLife`, as `components/Footer.tsx` does.

## GROQ queries and types

- **Where queries live.** Queries are in `apps/web/sanity/lib/queries.ts`. Wrap each complete query in `defineQuery()`.
- **Fragments.** Partial fragments (projection members interpolated with `${...}`) are plain template strings, **not** tagged `/* groq */`. The tag makes the Sanity editor extension lint them as standalone queries, which reports false parse errors.
- **Typegen.** After changing a schema type or a query, run `pnpm typegen`. Commit `apps/studio/schema.json` and `apps/web/sanity.types.ts`. Never hand-edit `sanity.types.ts`.
  - Typegen is configured in `apps/studio/sanity.cli.ts` (the `typegen` key). The old `sanity-typegen.json` is deprecated.
  - The Studio's `typegen` script formats the output with Biome.

## Sanity Studio (apps/studio)

- **Singletons.** Settings, Home, About and Contact are native singletons, registered under `document.singletons` in `sanity.config.ts`.
  - Settings uses the document ID `siteSettings` (definition ID `settings`).
  - The structure references them with `S.listItem().singleton(id)`.
  - To add a singleton, register it there. Don't hand-roll structure filters.
- **Presentation tool.** When you add a route to the site, update `mainDocuments` and `locations` in `sanity.config.ts`.
- **Icons.** Import from per-icon subpaths, such as `import { CogIcon } from "@sanity/icons/Cog"`. v5 removed the root exports.
- **Schema extraction** needs `--force` in Sanity 6. The scripts already pass it.

## Animation

Use `motion` and import from `motion/react`; `framer-motion` is its old name. The `motion-plus` package (Motion+, imported from `motion-plus/react`) is installed and available for premium components.

## Lint, format, TypeScript

- **Linting.** Biome via Ultracite. The root `biome.jsonc` extends the Ultracite core and React presets; `apps/web/biome.jsonc` adds the Next preset. Don't add ESLint or Prettier.
- **Backlog override.** A backlog override in `biome.jsonc` demotes violations that predate the switch to warnings. Fix them when you touch a file, and remove rules from the list as they reach zero.
- **No incremental type checking.** `incremental` is off in `packages/typescript-config/nextjs.json`: TypeScript 7's incremental cache missed changes to the global `SanityQueries` map in `sanity.types.ts` and reported stale errors. A full check takes about a second. If you ever see query results typed as `{}`, delete any `tsconfig.tsbuildinfo`.
- **TypeScript 7.** This is the native compiler. `next build` type-checks, and type errors fail the build.
