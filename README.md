# InterviaCode

## Purpose

This is a **learning and portfolio** project: practice integrating a realistic stack end to end and **showcase what I’ve learned** using the tools below—not a finished commercial product. **Work in progress**—rough edges, incomplete flows, and open TODOs are normal here.

At a high level it’s an **interview-style** experience: video via **GetStream**, a shared **Monaco** coding area in the meeting room, auth with **Clerk**, and data with **Convex**.

## Stack

| Layer | Tech |
|--------|------|
| Framework | [Next.js](https://nextjs.org) 16 (App Router), React 19 |
| Auth | [Clerk](https://clerk.com) |
| Backend / DB | [Convex](https://convex.dev) |
| Video | [Stream Video](https://getstream.io/video/) (`@stream-io/video-react-sdk`) |
| Editor | [Monaco Editor](https://github.com/surrealdb/awesome-monaco) (`@monaco-editor/react`) |
| UI | Tailwind CSS 4, shadcn-style components, `react-resizable-panels` |

## Features

- **Home** — Landing, quick actions, link to recordings.
- **Meetings** — Pre-call lobby (camera/mic), join flow, resizable **video \| code** layout with speaker/grid views, Stream `CallControls` (including recording when your Stream app and role allow it).
- **Recordings** — Lists call recordings from Stream (after a session is recorded and processed).
- **Schedule / Dashboard** — App routes for scheduling and admin-style views (see `src/app`).

## Prerequisites

- Node.js 20+ (recommended)
- Accounts: [Clerk](https://dashboard.clerk.com), [Convex](https://dashboard.convex.dev), [GetStream](https://dashboard.getstream.io) (Video)

## Environment variables

Create `.env.local` in the project root (never commit real secrets). Example:

```bash
# Clerk — https://dashboard.clerk.com → API Keys
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
# Must match Clerk → Frontend API URL; also set in Convex dashboard if you use Clerk webhooks
CLERK_FRONTEND_API_URL=

# Convex — from `npx convex dev` or Convex dashboard
CONVEX_DEPLOYMENT=
NEXT_PUBLIC_CONVEX_URL=
NEXT_PUBLIC_CONVEX_SITE_URL=

# GetStream Video — dashboard → your Video app
NEXT_PUBLIC_STREAM_API_KEY=
STREAM_SECRET_KEY=
# Optional alias if your team uses it:
# STREAM_SECRET=
```

**Stream recording:** Enable recording for your Video app in the GetStream dashboard if you want the built-in record button to produce assets. Hosts typically need `START_RECORD_CALL` / `STOP_RECORD_CALL` capabilities (Stream’s `CallControls` hides the control otherwise).

## Setup

```bash
cd interviacode
npm install
```

1. Configure `.env.local` as above.
2. Start Convex (generates types and syncs functions):

   ```bash
   npx convex dev
   ```

3. In another terminal, run the app:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Next.js dev server |
| `npm run build` | Production build |
| `npm run start` | Run production server |
| `npm run lint` | ESLint |

## Project layout (high level)

```
src/
  app/                 # App Router routes: (home), meeting/[id], recordings, schedule, dashboard
  components/          # UI, modals, Stream providers, MeetingRoom, CodeEditor, etc.
  actions/             # Server actions (e.g. Stream token)
  hooks/               # React hooks
  lib/                 # Utilities
  constants/           # Shared constants (e.g. coding questions)
convex/                # Convex schema, queries, mutations (see convex/README.md)
```

## Deploying

- **Next.js:** Vercel or any Node host; set the same env vars as production.
- **Convex:** `npx convex deploy` and point `NEXT_PUBLIC_CONVEX_URL` to the deployed deployment.
- **Clerk:** Add production URLs and keys; mirror `CLERK_FRONTEND_API_URL` / JWT templates as needed.
- **Stream:** Use production API key and secret; confirm recording and billing settings in the dashboard.

## License

Private project (`"private": true` in `package.json`).
