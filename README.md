# HUURBAKEN — Website

Bilingual (**English** & **Dutch**) web application for **HUURBAKEN** — direct acquisition of rented apartments, multi-family buildings, and residential portfolios across Germany.

Built with Next.js App Router, Tailwind CSS v4, `next-intl`, GSAP (`ScrollTrigger`) + Lenis smooth scrolling, React Hook Form + Zod validation, and direct SMTP email delivery via Nodemailer.

---

## Brand Identity (Logo, Color Palette & Typography)

### Logo Files

<p align="left">
  <img src="public/brand/huurbaken-logo-light.svg" alt="HUURBAKEN Primary Light Lockup" height="44" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="public/brand/huurbaken-mark.svg" alt="HUURBAKEN Geometric Mark" height="44" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="public/favicon.svg" alt="HUURBAKEN App Icon / Favicon" height="44" />
</p>

| Asset / Component | Location | Usage |
| --- | --- | --- |
| Primary Light Logo Lockup | [`public/brand/huurbaken-logo-light.svg`](public/brand/huurbaken-logo-light.svg) | Horizontal SVG lockup for light gallery surfaces & JSON-LD metadata |
| Primary Dark Logo Lockup | [`public/brand/huurbaken-logo-dark.svg`](public/brand/huurbaken-logo-dark.svg) | Inverted white SVG lockup for dark backgrounds |
| Geometric Emblem (Light) | [`public/brand/huurbaken-mark.svg`](public/brand/huurbaken-mark.svg) | Cobalt (`#254EDB`) house + Coral (`#E85D3F`) beacon mark |
| Geometric Emblem (Dark) | [`public/brand/huurbaken-mark-dark.svg`](public/brand/huurbaken-mark-dark.svg) | White (`#FFFFFF`) house + Coral (`#E85D3F`) beacon mark |
| SVG Browser Favicon | [`public/favicon.svg`](public/favicon.svg) | `64×64` Cobalt tile favicon |
| React Logo & Dock Mark | [`src/components/HuurbakenLogo.tsx`](src/components/HuurbakenLogo.tsx) | Shared `HuurbakenLogo` & `HuurbakenMark` components used across header, dock, drawer, and footer |
| Dynamic PNG App Icons & OG Cards | [`src/app/icon.tsx`](src/app/icon.tsx), [`src/app/apple-icon.tsx`](src/app/apple-icon.tsx), [`src/app/[locale]/opengraph-image.tsx`](src/app/%5Blocale%5D/opengraph-image.tsx) | Generated `64×64` icon, `180×180` Apple touch icon, and localized `1200×630` OpenGraph PNG cards |

### Color Palette

Defined in [`src/app/globals.css`](src/app/globals.css) (`@theme` design tokens):

| Role | Token | Hex | Usage |
| --- | --- | --- | --- |
| **Primary Cobalt** | `--color-primary` | `#254EDB` | Primary CTAs, brand mark stroke, active states, and app icon background |
| **Primary Cobalt Hover** | `--color-primary-hover` | `#1D3EB8` | Hover state for primary buttons |
| **On Primary** | `--color-on-primary` | `#FFFFFF` | Text & icons on Cobalt surfaces |
| **Accent Coral** | `--color-coral` | `#E85D3F` | Brand beacon accent, active indicators, and validation highlights |
| **Surface White** | `--color-surface` | `#FFFFFF` | Primary editorial gallery background |
| **Surface Stone / Linen** | `--color-surface-stone` | `#F8F7F4` | Secondary warm gallery section surface |
| **On-Surface Ink** | `--color-on-surface` | `#141615` | Primary headings, body copy, and secondary pill buttons |
| **Muted Ink** | `--color-on-surface-muted` | `#646966` | Eyebrows, subtitles, and metadata labels |
| **On-Dark Ink** | `--color-on-dark` | `#FFFFFF` | Headings and labels on photography / dark frosted surfaces |
| **On-Dark Muted** | `--color-on-dark-muted` | `#D4D7D5` | Captions and helper text on dark surfaces |
| **Outline** | `--color-outline` | `#646966` | Hover border emphasis |
| **Subtle Outline Rule** | `--color-outline-subtle` | `#E6E4DF` | Card borders, hairlines, and section dividers |

### Typography & Font Names

- **Primary Font Family:** **`Plus Jakarta Sans`** (loaded via `next/font/google` in [`src/app/[locale]/layout.tsx`](src/app/%5Blocale%5D/layout.tsx), CSS variable `--font-jakarta`, subset `latin`, weights `400`, `500`, `600`, `700`, `800`).
- **Fallback Stack:** `"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
- **Role Tokens (`globals.css`):** `--font-display`, `--font-headline`, `--font-title`, `--font-body`, `--font-label` all resolve cleanly to `Plus Jakarta Sans`.

| Type Token | Size / Line Height | Weight | Letter Spacing |
| --- | --- | --- | --- |
| `--text-display` / `--text-display-mobile` | `56px / 60px` (`32px / 36px` mobile) | `800` | `-1.4px` (`-0.6px` mobile) |
| `--text-headline-lg` / `-mobile` | `38px / 44px` (`28px / 34px` mobile) | `800` (`700` mobile) | `-0.8px` (`-0.4px` mobile) |
| `--text-headline-md` | `28px / 34px` | `700` | `-0.4px` |
| `--text-headline-sm` | `20px / 28px` | `700` | `0px` |
| `--text-title-lg` / `--text-title-md` | `18px / 24px` · `15px / 22px` | `700` | `-0.2px` · `0px` |
| `--text-body-lg` / `-md` / `-sm` | `17px / 26px` · `15px / 23px` · `13px / 20px` | `400` | `0px` |
| `--text-label-lg` / `-md` / `-sm` | `14px / 20px` · `12px / 16px` · `12px / 16px` | `700` | `0px` · `0.3px` · `1.0px` |

---

## Tech Stack

- **Framework:** Next.js `^16.5.0` (App Router, Turbopack, static SSG per locale) & React `^19.3.1`
- **Language & Styling:** TypeScript (`^7.0.2`), Tailwind CSS v4 (`@tailwindcss/postcss`, `@tailwindcss/forms`)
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

Create `.env.local` (or `.env`, both ignored by Git via [`.gitignore`](.gitignore)) in the project root:

> **Important:** Keep real credentials only inside `.env` / `.env.local` — never commit live passwords to [`.env.example`](.env.example).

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

**SMTP TLS note:**
- Use `SMTP_PORT=465` with `SMTP_SECURE=true` (implicit SSL/TLS), **or**
- Use `SMTP_PORT=587` with `SMTP_SECURE=false` (STARTTLS — automatically normalized by [`src/lib/mailer.ts`](src/lib/mailer.ts)).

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
