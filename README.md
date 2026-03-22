# DistroAPI Web

Frontend application for the DistroAPI project. It provides public documentation, an interactive playground, and distro browsing pages powered by the DistroAPI REST endpoints.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Lucide icons

## Project Structure

- `app/` route pages (`/`, `/docs`, `/playground`, `/distros`)
- `components/` layout and UI components
- `lib/api.ts` API client and shared frontend types

## Development

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

By default the app targets:

- `https://distroapi.netlify.app/v1`

## Quality Checks

Run lint:

```bash
npm run lint
```

Build production bundle:

```bash
npm run build
```

## Deployment

Recommended platform: Vercel.

1. Import this repository into Vercel.
2. Keep build settings as default for Next.js.
3. Deploy `main` for production.

## Repository Notes

- This repository intentionally ignores local assistant/context files:
  - `AGENTS.md`
  - `CLAUDE.md`
