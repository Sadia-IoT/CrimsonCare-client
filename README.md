# CrimsonCare Client

Next.js App Router + TypeScript frontend for the CrimsonCare blood donation
application.

## Features

- Public CrimsonCare home, About, Contact, donor search, and pending requests.
- Better Auth client with email/password session handling and JWT plugin.
- Responsive role dashboards for Donor, Volunteer, and Admin.
- Light/dark themes with persistent preference.
- Loading, empty, validation, error, modal, and disabled-payment states.
- Floating medical-information assistant with server-side provider credentials.

## Setup

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. Configure the server URL and contact values in
`.env.local`. Never place private secrets in `NEXT_PUBLIC_*` variables.

## Commands

- `npm run dev` - start Next.js development mode.
- `npm run lint` - run ESLint.
- `npm run typecheck` - run TypeScript without emitting.
- `npm run build` - create a production build.
- `npm start` - serve the production build.

## Deployment

Deploy this directory to Vercel. Set `NEXT_PUBLIC_API_BASE_URL`,
`NEXT_PUBLIC_BETTER_AUTH_URL`, and optional public contact values in the
Vercel environment. Vercel configuration is in `vercel.json`.
