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

Deploy this directory (the `client` root) to Vercel. Set
`NEXT_PUBLIC_API_BASE_URL` to the Render API URL plus `/api`, and
`NEXT_PUBLIC_BETTER_AUTH_URL` to the Render API URL plus
`/api/auth/better`. Set `NEXT_PUBLIC_CONTACT_EMAIL` and
`NEXT_PUBLIC_CONTACT_PHONE` only if those public contact details are ready to
publish. Vercel configuration is in `vercel.json`.

The server's `CLIENT_ORIGIN` must match the deployed Vercel origin. Better Auth
secrets belong only in the Render server environment, never in `NEXT_PUBLIC_*`
variables. Deployment has not been run.
