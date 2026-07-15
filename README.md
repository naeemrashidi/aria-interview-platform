# ARIA – AI Interview Coaching Platform

Live product: [ariainterview.com](https://ariainterview.com)

ARIA is a subscription SaaS that helps job seekers practice for interviews with AI-driven coaching. It ships as a marketing and account website paired with a Windows desktop application, connected through a licensing and billing flow I designed end to end.

This repository is a portfolio showcase: an architecture overview, curated code samples, and screenshots from the production product. It is not the full source tree.

## System Overview

```mermaid
flowchart LR
    A[Marketing Site] --> B[Sign Up]
    B --> C[Stripe Checkout]
    C --> D[Plan + License Key]
    D --> E[Desktop App Activation]
    E --> F[Practice Session]
```

- **Web application** – marketing site, authentication, subscription checkout, and account dashboard.
- **Desktop application** – Windows client activated with a license key issued after checkout, used for live practice sessions.
- **Billing** – subscription plans (Free, Pro, Elite) provisioned through Stripe Checkout, with plan-to-price mapping handled server side.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS, shadcn/ui |
| Backend | Node.js, Express |
| Payments | Stripe Checkout API |
| Data | Supabase (PostgreSQL) |
| Desktop | React + TypeScript packaged as a native Windows app |

## Code Samples

A small set of representative files, included to illustrate coding style and structure rather than to reproduce the full application.

- [`code-samples/backend/stripe-api.mjs`](code-samples/backend/stripe-api.mjs) – Express endpoint that creates a Stripe Checkout session from a selected plan.
- [`code-samples/web-frontend/Pricing.tsx`](code-samples/web-frontend/Pricing.tsx) – Pricing section component with plan comparison and auth-aware call-to-action routing.
- [`code-samples/desktop-app/LoginPage.tsx`](code-samples/desktop-app/LoginPage.tsx) – Desktop app license activation screen.

## Screenshots

| Marketing Site | Account Dashboard | Desktop App |
|---|---|---|
| ![Landing page](screenshots/web-landing.png) | ![Dashboard](screenshots/web-dashboard.png) | ![Desktop profile](screenshots/desktop-profile.png) |

## About This Repository

Most of my engineering work has been in private enterprise and client codebases. This repository is a recently organized, deliberately partial showcase of a live product I built. Environment configuration, API keys, and core session logic are intentionally excluded and the code here is not intended to run standalone.

See [LICENSE](LICENSE) for usage terms.
