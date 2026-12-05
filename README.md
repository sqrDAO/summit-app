# Web3 Builders' Summit 2026 — Event App

The event app for Web3 Builders' Summit 2026 (LFBUIDL): agenda, sessions, speakers, partners and side events, plus live audience features (panel Q&A with upvotes, debate voting, session reactions) and full-screen views for the venue LED screens. Installable as a PWA with push notifications.

## Stack

- Next.js 16 (App Router, React Compiler), React 19, TypeScript
- Tailwind CSS v4
- Firebase: Auth (Google and email/password), Firestore, Cloud Messaging
- `@ducanh2912/next-pwa` for the service worker
- Zustand, date-fns, `qrcode`
- Vercel Analytics
- pnpm

## Getting started

```bash
pnpm install
pnpm dev      # next dev --turbopack, http://localhost:3000
pnpm build    # next build --webpack (the PWA plugin needs webpack)
pnpm start
```

Set these in `.env.local` (no example file is committed):

```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_VAPID_KEY=
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=
```

## Layout

- `src/app/` — routes: `/agenda`, `/sessions/[id]` (with `/qa` and `/display` views), `/debates`, `/speakers`, `/partners`, `/side-events`, and `/led` screens (`/led/keynote`, `/led/install`)
- `src/data/` — static event content: sessions, speakers, debates, keynotes, partners, side events
- `src/components/`, `src/hooks/`, `src/context/`, `src/lib/` — UI, Firestore hooks, auth and Firebase setup
- `worker/index.ts` — custom service-worker code that next-pwa bundles in; it shows Firebase Cloud Messaging background notifications
- `QA_PANEL_QA.md` — manual test plan for the panel Q&A feature

## Deploy

The Vercel git integration deploys the app: pushes to `main` go to production and pull requests get preview deploys. There is no `vercel.json` or CI workflow in the repo.

### Firestore rules

`firebase.json` deploys only the Firestore rules (`firestore.rules`: `debates`, `votes`, `reactions`, `panelQA`). The default project is `summit-app-5746f` (`.firebaserc`).

```bash
firebase deploy --only firestore:rules
```

## License

© sqrDAO. All rights reserved. No license is granted to reuse this code.
