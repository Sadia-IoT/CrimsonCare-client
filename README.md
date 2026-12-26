# CrimsonCare Client

Next.js App Router + TypeScript frontend for **CrimsonCare**, a blood donation
platform that connects donors, volunteers, and families across Bangladesh.

- **Client repository:** `client/` (this directory)
- **Server repository:** `server/` (Express + MongoDB API)
- **Live URL:** `https://crimson-care-client.vercel.app/` (staging; auto-deployed
  from `main` on Vercel)

## Purpose

CrimsonCare gives people a clear, responsive place to publish blood donation
requests, find active donors by blood group and location, respond as a donor,
and coordinate through a role-based dashboard. Public pages are welcoming and
accessible; private pages are protected by Better Auth sessions and server-side
authorization.

## Key Features

- **Public site:** responsive home, About, Contact, public pending requests,
  and donor search (valid Bangladesh district/upazila pairs only; no results
  are shown until the search is submitted).
- **Home page:** hero with **Join as a donor** (`/register`) and **Search
  donors** (`/search-donors`) plus a calm animated custom blood-drop SVG emblem
  (soft rose palette that adapts to light/dark mode, with reduced-motion
  support), featured "how it works" steps, pending request cards, active-donor
  search, and a Contact Us section with a working contact form and contact
  details.
- **Authentication:** Better Auth email/password via the Better Auth client.
  Registration collects name, email, required avatar (uploaded to ImageBB via
  `POST /api/uploads/avatar`), blood group, district, upazila, password, and
  confirm password. Login/registration link to each other; no email
  verification is required. The navbar switches after login to show a Funding
  link and an avatar dropdown with Dashboard and Logout.
- **Private dashboard:** sidebar layout (no top navbar), responsive on mobile,
  with role-aware navigation and route guards.
- **Profile:** read-only form initially, Edit button, editable fields with a
  Save/Cancel, read-only email, and optional avatar replacement via ImageBB.
- **Donor dashboard:** welcome message, up to three latest self-created requests
  in a table (hidden when empty) with recipient, location, date/time, blood
  group, status, assigned donor when in progress, View/Edit/Delete actions, and
  Done/Canceled buttons only while in progress. "View all my requests" goes to
  `/dashboard/my-donation-requests`, which adds status filtering and pagination.
- **Create request:** read-only requester name/email, recipient details,
  validated district/upazila selectors, hospital, address, blood group, date,
  time, detailed message, and pending-by-default status set by the server.
- **Request details:** private page with all request information and a Donate
  button for donor accounts. The modal contains read-only donor name and email
  inputs and a confirm action that moves the request to in progress.
- **Admin & volunteer features:** staff dashboard home shows three statistics
  cards with icons (total donors, verified total funding, total donation
  requests) plus requests-by-status and six-month request charts. Admins get
  user management (block/unblock, make volunteer, make admin) and full request
  management. Volunteers can create and manage their own requests and, on the
  all-requests page, can only view/filter and update status.
- **Funding page (private):** lists only server-verified successful
  contributions (supporter name, amount, funding date) with totals, pagination,
  and a Give fund flow that creates a real SSLCommerz checkout and redirects
  the browser to the hosted gateway. Success/failed/canceled return messages
  are shown without ever marking a payment as paid in the browser.
- **Contact:** submissions are sent to `POST /api/contact` and stored by the
  server.
- **Donation assistant:** floating chat widget backed by the server-side AI
  provider with visible medical disclaimers and rate-limit/error states.
- **Design:** custom crimson theme with light/dark mode, consistent spacing,
  focus states, empty/loading/error states, and responsive layouts.

## Main npm Packages

- `next`, `react`, `react-dom` - App Router UI
- `better-auth` - authentication client with JWT plugin
- `typescript`, `eslint`, `eslint-config-next` - type checking and linting

## Setup

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. The API server should be running at
`http://localhost:5000` (see `server/README.md`).

### Environment variables

Only public, non-secret values belong in `.env.local`:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | Server API base, e.g. `http://localhost:5000/api` (a plain origin like `http://localhost:5000` is also accepted; `NEXT_PUBLIC_API_URL` works as an alias) |
| `NEXT_PUBLIC_BETTER_AUTH_URL` | Full Better Auth base including path, e.g. `http://localhost:5000/api/auth/better` |
| `NEXT_PUBLIC_CONTACT_PHONE` | Public contact phone shown on contact sections |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public contact email shown on contact sections |

Never place private keys (ImageBB, AI provider, SSLCommerz, Better Auth secret,
MongoDB URI) in `NEXT_PUBLIC_*` variables or in this repository.

## Commands

- `npm run dev` - start Next.js development mode
- `npm run lint` - run ESLint
- `npm run typecheck` - run TypeScript (`tsc --noEmit`)
- `npm run build` - production build
- `npm start` - serve the production build

## Routes

| Route | Access | Purpose |
|---|---|---|
| `/` | Public | Home with hero, featured sections, requests, donor search, contact form |
| `/about` | Public | Mission and values |
| `/contact` | Public | Contact details + form |
| `/donation-requests` | Public | Pending requests list |
| `/donation-requests/[id]` | Signed-in | Request details + donation response modal |
| `/search-donors` | Public | Donor search by blood group, district, upazila |
| `/login`, `/register` | Public | Better Auth sign-in / registration |
| `/funding` | Signed-in | Verified contributions + Give fund checkout |
| `/dashboard` | Signed-in | Role-aware dashboard overview |
| `/dashboard/profile` | Signed-in | View/edit own profile |
| `/dashboard/create-donation-request` | Signed-in | Create a request |
| `/dashboard/my-donation-requests` | Signed-in | Own requests with filter + pagination |
| `/dashboard/edit-donation-request/[id]` | Pending own or admin | Edit a pending request |
| `/dashboard/all-blood-donation-request` | Admin/Volunteer | All requests with filter + lifecycle actions |
| `/dashboard/all-users` | Admin | User status/role management |

## Deployment (Vercel staging - verified)

Live at `https://crimson-care-client.vercel.app/`, connected to the Render API
at `https://crimsoncare-server-staging.onrender.com` and the dedicated Atlas
`crimsoncare-staging` database. No secrets are stored in this repository.

1. Import the `CrimsonCare-client` repository root into Vercel (Root Directory
   blank, framework preset Next.js; `vercel.json` included). Pushing to `main`
   auto-deploys.
2. Production environment variables (save each as **Config**, not Secret -
   Vercel blocks saving `NEXT_PUBLIC_*` names as Secret):
   - `NEXT_PUBLIC_API_BASE_URL=https://crimsoncare-server-staging.onrender.com`
   - `NEXT_PUBLIC_BETTER_AUTH_URL=https://crimsoncare-server-staging.onrender.com/api/auth/better`
   - `NEXT_PUBLIC_CONTACT_EMAIL=sadiasultana42243@gmail.com`
   - `NEXT_PUBLIC_CONTACT_PHONE=+8801840477585`
3. Keep the server's `CLIENT_ORIGIN` as the exact Vercel origin
   (`https://crimson-care-client.vercel.app`, no trailing slash).
4. Redeploy after env changes and verify direct reload of public and private
   routes while signed in, registration with ImageBB avatar upload, funding
   sandbox checkout, and the chatbot.
5. Both origins are HTTPS: Better Auth uses `Secure` + `SameSite=None` cookies
   so the cross-site session works between Vercel and Render.

## Verification

```powershell
npm run lint
npx tsc --noEmit
npm run build
```

- All three pass; 19 routes build. Home hero verified visually in light and
  dark mode locally.
- Live staging flows verified via the API with a QA donor account: registration
  with real ImageBB avatar upload, login/logout, JWT-protected API calls,
  profile update, donor search, donation-request create/public/edit/delete,
  contact form, funding checkout session creation (SSLCommerz sandbox), donor
  role restrictions, CORS, and a real AI chatbot answer.
- Not yet independently confirmed: completing a real SSLCommerz sandbox
  payment from the browser, and a side-by-side browser pass over admin UI
  pages (owner promoted the admin account and confirmed the role).
