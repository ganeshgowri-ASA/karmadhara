![Version](https://img.shields.io/badge/version-1.2.0-blue) ![Next.js](https://img.shields.io/badge/Next.js-14-black) ![License](https://img.shields.io/badge/license-private-lightgrey)

# KarmaDhara Enterprise Portal

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Customization

All branding, contact, and configurable values are centralized in a single file:

```
src/config/portal-config.ts
```

To white-label or customize the portal for your organization, **edit only that file**. No other source files need to change for typical branding updates.

### What you can configure

| Setting | Description |
|---|---|
| `companyName` | Full company name (used in page descriptions and app text) |
| `companyAbbreviation` | Short badge shown in the logo (2–4 chars, e.g. `"ACME"`) |
| `logoUrl` | URL to a logo image; leave `""` to use the text badge fallback |
| `portalName` | Application name shown in the header and browser tab |
| `portalSubtitle` | Sub-title shown under the portal name |
| `copyrightText` | Footer copyright line on the login page |
| `themeColors` | Primary, accent, and emergency color hex values |
| `contactDetails` | Security helpline, toll-free, service desk, and email addresses |
| `emergencyContacts` | Shift-rotation on-call contacts shown in the Emergency modal |
| `usefulLinks` | Quick-links listed on the Overview / Home page |
| `demoCredentials` | Username and password for the demo login (dev only) |

### Example: change company name and logo

```ts
// src/config/portal-config.ts
export const companyName = "Acme Corp";
export const companyAbbreviation = "AC";
export const logoUrl = "https://cdn.acme.com/logo.svg";
export const copyrightText = `© ${new Date().getFullYear()} Acme Corp. All rights reserved.`;
```

### Example: update emergency contacts

```ts
export const emergencyContacts: EmergencyContact[] = [
  {
    dept: "IT Operations",
    morning: "Alice Smith - 9990001111",
    evening: "Bob Jones - 9990001112",
    night:   "Carol White - 9990001113",
  },
  // add more rows as needed
];
```

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
