# Blackfalds & Area Historical Society

Website for the [Blackfalds & Area Historical Society](https://www.blackfaldshistoricalsociety.com), with its content managed in Sanity.

A pnpm + Turborepo monorepo:

| Path                         | What it is                                                              |
| ---------------------------- | ----------------------------------------------------------------------- |
| `apps/web`                   | Next.js 16 site (App Router, Cache Components, Sanity Live, Tailwind 4) |
| `apps/studio`                | Sanity Studio 6 (content editing, Presentation tool for visual editing) |
| `packages/typescript-config` | Shared `tsconfig` presets                                               |

## Requirements

- Node 24 (`.nvmrc`)
- pnpm 12, pinned in `package.json` under `packageManager`. If your global pnpm is older and fails to switch versions, run commands through corepack (`corepack pnpm install`) or upgrade it with `npm i -g pnpm@12`.

## Setup

```bash
pnpm install
cp apps/web/.env.example apps/web/.env.local     # then fill in the values
cp apps/studio/.env.example apps/studio/.env     # then fill in the values
```

## Commands

Run all commands from the repo root.

| Command                            | Does                                                                |
| ---------------------------------- | ------------------------------------------------------------------- |
| `pnpm dev`                         | Site on http://localhost:3000 and Studio on http://localhost:3333   |
| `pnpm dev:web` / `pnpm dev:studio` | Run just one of them                                                |
| `pnpm build`                       | Build both apps (Turborepo, cached)                                 |
| `pnpm check` / `pnpm fix`          | Lint and format with Ultracite (Biome)                              |
| `pnpm check-types`                 | Type-check both apps (TypeScript 7)                                 |
| `pnpm typegen`                     | Extract the Studio schema and regenerate `apps/web/sanity.types.ts` |
| `pnpm deploy:studio`               | Deploy the Studio to Sanity hosting                                 |

Run `pnpm typegen` after changing a schema type or a GROQ query, and commit the regenerated `apps/studio/schema.json` and `apps/web/sanity.types.ts`.

## How content gets to the site

- Pages are prerendered and cached using Next.js Cache Components. All Sanity data is fetched through `sanityFetch` in `apps/web/sanity/lib/live.ts`.
- When a document changes, a Sanity webhook calls `POST /api/revalidate`, which expires the cached Sanity data. `<SanityLive>` also refreshes pages for visitors who are on the site at that moment.
- Studio's Presentation tool opens the site in draft mode (`/api/draft-mode/enable`) for click-to-edit previews.
- Settings, Home, About and Contact are Studio singletons (`document.singletons` in `apps/studio/sanity.config.ts`). They can't be duplicated or created twice.

## Deployment

- **Website:** Vercel project with Root Directory `apps/web`. It needs the variables from `apps/web/.env.example`, including `SANITY_REVALIDATE_SECRET`.
- **Studio:** `pnpm deploy:studio` deploys to Sanity hosting. The app ID is set in `apps/studio/sanity.cli.ts`, and auto-updates are on.
- **Publish webhook:** set up in sanity.io/manage under API → Webhooks.
  - URL: `https://www.blackfaldshistoricalsociety.com/api/revalidate`
  - Triggers: create, update, delete
  - Secret: the same value as `SANITY_REVALIDATE_SECRET`
