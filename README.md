# HUURBAKEN — Website

Bilingual (**English** & **Dutch**) web application for **HUURBAKEN** — direct acquisition of rented apartments, multi-family buildings, and residential portfolios across Germany.

Built with Next.js App Router, Tailwind CSS v4, `next-intl`, GSAP (`ScrollTrigger`) + Lenis smooth scrolling, React Hook Form + Zod validation, and direct SMTP email delivery via Nodemailer.

---

## Tech Stack

- **Framework:** Next.js `^16.5.0` (App Router, Turbopack, static SSG per locale) & React `^19.3.1`
- **Language & Styling:** TypeScript (`^7.0.2`), Tailwind CSS v4 (`@tailwindcss/postcss`, `@tailwindcss/forms`), `Plus Jakarta Sans`
- **Internationalization:** `next-intl` (`^4.16.3`) with localized URL slugs (`en` default without prefix, `nl` under `/nl/...`)
- **Motion & UX:** GSAP (`^3.15.1` + `ScrollTrigger`) and Lenis (`^1.3.30`) with desktop-only luxury parallax/pinning and lightweight mobile GPU animations
- **Forms & Email:** `react-hook-form`, `zod`, and `nodemailer` (`^10.6.3`) via `POST /api/inquiry`

---

## Getting Started

### 1. Prerequisites

- Node.js 20+ and npm

### 2. Install Dependencies

```bash
npm install
```

> On Windows PowerShell where script execution policies restrict `npm.ps1`, run `npm.cmd install`.

### 3. Configure Environment Variables

Create a local environment file `.env.local` in the project root (ignored by Git via `.gitignore`):

> **Important:** Never place live passwords or API secrets inside `.env.example`, as `.env.example` is tracked by Git.

```env
# Canonical public URL (used for metadata, JSON-LD logo, and OpenGraph tags)
NEXT_PUBLIC_SITE_URL=https://huurbaken.de

# Direct SMTP delivery for inquiry forms
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your-email@example.com
SMTP_PASS=your-app-password
SMTP_FROM="HUURBAKEN Inquiries <your-email@example.com>"
CONTACT_TO_EMAIL=office@huurbaken.de

# Send an automatic EN/NL confirmation email to the visitor when an email is provided
SMTP_SEND_CONFIRMATION=true

# Optional: set to true only for offline local UI testing without SMTP credentials
SMTP_ALLOW_DEMO=false

# Optional Formspree fallback URL when SMTP variables are unset
FORMSPREE_ENDPOINT=
```

**SMTP TLS note for Nodemailer:**
- Use `SMTP_PORT=465` with `SMTP_SECURE=true` (implicit SSL/TLS), **or**
- Use `SMTP_PORT=587` with `SMTP_SECURE=false` (STARTTLS).

### 4. Run Locally

```bash
npm run dev
```

Open `http://localhost:3000` (English) or `http://localhost:3000/nl` (Dutch).

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle and prerender all `[locale]` SSG routes |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Run strict TypeScript checking (`tsc --noEmit`) |
| `npm run lint` | Run Next.js linting |

---

## Pages Overview (Short Brief)

All public pages are statically generated in both English and Dutch via `src/app/[locale]/` and rendered by dedicated view components in `src/components/views/`.

| Page | EN URL | NL URL | Short Brief |
| --- | --- | --- | --- |
| **Home** | `/` | `/nl` | Full-bleed architectural hero, word-by-word scroll-scrubbed positioning statement, 4 property scale cards, 5-stage process switcher, regional scope showcase, asymmetric trust split, tabular benchmarks, quick FAQ accordion, and inline callback form. |
| **How It Works** | `/how-it-works` | `/nl/hoe-het-werkt` | Detailed 4-stage acquisition workflow (Inquiry to German *Notar*), interactive frosted timeline showcase, structured stage specifications, document readiness checklist, and bottom callback capture. |
| **About** | `/about` | `/nl/over-ons` | Principal buyer philosophy, 3 acquisition standards, side-by-side comparison of broker friction vs. direct HUURBAKEN execution, 4 owner profile cards, benchmarks, and CTA band. |
| **FAQ** | `/faq` | `/nl/veelgestelde-vragen` | Searchable, topic-filtered owner knowledge base (`All`, `Process & Scope`, `Tenants & Law`, `Discretion`) covering German §566 BGB lease continuity and off-market transfers, plus direct advisor card. |
| **Contact / Review** | `/contact` | `/nl/contact` | Confidential inquiry hub switching between **Quick Callback (30s)** and **Full Property Details**, displaying expectation checklist, 3-step response timeline, direct contact fallback, and GDPR consent. |
| **Privacy & Impressum** | `/privacy` | `/nl/privacy` | GDPR / DSGVO data-handling policy with section jump navigation and statutory German *Impressum* disclosure box. |
| **404 Not Found** | `/404` / unmatched | `/nl/...` | Localized fallback view guiding visitors back to active pages. |

---

## Architecture Highlights

### Responsive Desktop & Mobile UI
- **Desktop (`>= 1024px`):** Transparent/fixed top header that bends along a GSAP curve into a vertical liquid-glass right dock with route icons; ScrollTrigger center-pinned showcase cards (`ScrollPinnedShowcase.tsx`); image parallax and lens rack-focus transitions.
- **Mobile & Tablet (`< 1024px`):** Clean single-row frosted top bar with an animated high-rounded **speech-bubble menu** (`MobileSpeechMenu.tsx`) targeting the top-right menu icon, horizontally scrollable showcase step cards, photo-topped stacked sections, and thumb-first form ordering on `/contact` and `/faq`.

### Contact Inquiry Endpoint (`POST /api/inquiry`)
- Both `QuickCallbackForm` and `AssessmentForm` submit JSON to `src/app/api/inquiry/route.ts`.
- Submissions are validated with Zod, checked for honeypot `_gotcha` spam traps, sanitized against header injection/HTML XSS, and sent directly via `src/lib/mailer.ts` (`getSmtpConfig`, `sendInquiryViaSmtp`) to `CONTACT_TO_EMAIL` (with optional localized EN/NL confirmation receipt to the sender).
- If neither SMTP nor `FORMSPREE_ENDPOINT` is configured (and `SMTP_ALLOW_DEMO` is not `'true'`), the API returns HTTP `503`.

### Branding & Metadata Routes
- Vector brand marks live in `public/favicon.svg` and `public/brand/`, paired with shared React SVG components `HuurbakenMark` and `HuurbakenLogo` (`src/components/HuurbakenLogo.tsx`).
- App icons and localized social preview images are generated dynamically via Next.js App Router image routes: `src/app/icon.tsx`, `src/app/apple-icon.tsx`, and `src/app/[locale]/opengraph-image.tsx`.
- `src/proxy.ts` handles `next-intl` routing while bypassing API, static assets, `/icon`, `/apple-icon`, and `/*/opengraph-image` routes.

### Adding a New Language
1. Add the locale code and optional translated pathnames in `src/i18n/routing.ts`.
2. Duplicate `messages/en.json` into `messages/<locale>.json` and translate its keys (matching `src/i18n/types.ts`).
3. Extend locale labels/fallbacks in `src/lib/metadata.ts`, `src/app/[locale]/opengraph-image.tsx`, `src/app/api/inquiry/route.ts`, and `src/lib/mailer.ts` if needed.
