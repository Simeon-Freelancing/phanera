# Phanera Capital website

The site is built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Run locally

```sh
npm install
npm run dev
```

Open `http://localhost:3000`. Use `npm run build` to create a production build.

## Email setup

Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`,
`RESEND_FROM_EMAIL` (a sender verified with Resend), and optionally
`PITCH_RECIPIENT_EMAIL`. The dedicated `/pitch` form sends founder details and
a pitch deck link to the server-side `/api/pitch` route; no API secret is
exposed to the browser. Until configured, the form shows an explicit setup
message and provides the enquiries email as fallback.

## Content and assets

- Edit member profiles, roles, themes, and portfolio entries in
  `src/lib/content.ts`.
- Add member photos under `public/assets/profiles/`, then set that member's
  `image` path in `src/lib/content.ts` (for example,
  `/assets/profiles/member-name.jpg`).
- Add portfolio logos under `public/assets/companies/` and set each entry's
  `logo` path in the same data file.
- `/team` contains the general partner, four partner profiles, and two analyst
  profiles. `/advisory` is the separate advisory-board page, and `/portfolio`
  lists the portfolio companies.
