# StudyGrind Tutoring — IDE AI Setup Prompt

## How to use this file
After uploading all project files into your IDE (Cursor, Windsurf, etc.),
open the AI chat panel and paste everything below the horizontal rule.
The AI will complete the setup in order — do not skip steps.

---

You are working on a Next.js 15 App Router project for **StudyGrind Tutoring**. The full codebase is already scaffolded and uploaded. Your job is to make it production-ready without changing any copy, colors, fonts, or component logic unless it is directly causing a build or runtime error.

---

## Project Context

**Client:** StudyGrind Tutoring
**Repository name:** `studygrind-tutoring`
**Pages:** Home ( / )

**Tech stack:**
- Next.js 15 App Router, React 19
- TypeScript 5 — strict mode, zero `any` types
- Tailwind CSS v4 — CSS-first config, all design tokens live in `app/globals.css` inside `@theme {}`, no `tailwind.config.js`
- Framer Motion v11 — all animations
- shadcn/ui — Radix UI primitives
- react-hook-form + zod — form validation (API route only for this project)
- next/font/google — Fraunces (display), Plus Jakarta Sans (body), Lora italic (accent)
- Nodemailer + Gmail SMTP — contact form API route at `app/api/contact/route.ts`
- next-themes — dark mode
- @vercel/analytics + @vercel/speed-insights

---

## Setup Tasks — Complete in This Exact Order

### 1. Install dependencies

```bash
npm install
```

If you see peer dependency conflicts, use `--legacy-peer-deps`. Do not upgrade or downgrade any package versions.

---

### 2. Initialize shadcn/ui

```bash
npx shadcn@latest init
```

When prompted:
- Style: Default
- Base color: Neutral
- CSS variables: Yes
- Overwrite globals.css: **No** — the file already has the correct `@theme` block

Then add only the Accordion component (the only shadcn primitive used in this project):

```bash
npx shadcn@latest add accordion
```

Do not add any other shadcn components.

---

### 3. Verify Accordion animation CSS is present

Open `app/globals.css` and confirm these keyframes exist at the bottom:

```css
@keyframes accordion-down {
  from { height: 0; }
  to { height: var(--radix-accordion-content-height); }
}
@keyframes accordion-up {
  from { height: var(--radix-accordion-content-height); }
  to { height: 0; }
}
.animate-accordion-down { animation: accordion-down 0.25s ease-out; }
.animate-accordion-up { animation: accordion-up 0.25s ease-out; }
```

If missing, add them to the bottom of `app/globals.css`.

---

### 4. Add placeholder images

Create the directory `public/images/` if it doesn't exist and add:

- `public/og-image.jpg` — exactly 1200×630px (social share image)

Use any solid color placeholder for now. This file must exist or Next.js metadata will warn on build.

---

### 5. Verify Tailwind v4 token syntax

Open `app/globals.css` and confirm the `@theme {}` block uses these exact token names:

```css
@theme {
  --color-brand-primary: #C2855A;
  --color-brand-secondary: #1C1917;
  --color-brand-accent: #F5E6D3;
  --color-brand-success: #10b981;
  --color-background: #FAF7F4;
  --color-surface: #ffffff;
  --color-surface-dark: #2A2420;
  --color-text: #1C1917;
  --color-text-muted: #6b7280;
  --color-border: #e5e7eb;
  --font-display: var(--font-display);
  --font-body: var(--font-body);
  --font-accent: var(--font-accent);
}
```

---

### 6. Fix TypeScript "use client" directives

Run:

```bash
npm run type-check
```

**The most common error:** Framer Motion's `motion` component cannot be used inside React Server Components. Every file that imports from `"framer-motion"` must have `"use client"` as its very first line.

Check these files and add `"use client"` if missing:

- `components/layout/Footer.tsx` — uses `motion`
- `components/sections/HeroFullBleed.tsx` — uses `motion`
- `components/sections/SocialProofBar.tsx` — uses `motion`
- `components/sections/ProblemSolutionBlock.tsx` — uses `motion`
- `components/sections/FeatureGrid.tsx` — uses `motion`
- `components/sections/TestimonialsCarousel.tsx` — uses `motion`, `useState`, `useEffect`
- `components/sections/FAQAccordion.tsx` — uses `motion`
- `components/sections/OrderCTA_Banner.tsx` — uses `motion`

Files that already have `"use client"` (do not change):
- `components/layout/Navbar.tsx`

Fix any remaining TypeScript errors. Do not suppress errors with `// @ts-ignore` — fix them properly.

---

### 7. Run the build

```bash
npm run build
```

Fix every error that appears. Rules:
- Do not change any text content, colors, font names, or animation logic
- Do not replace `next/image` with `<img>` tags
- Do not add `eslint-disable` comments to hide errors

---

### 8. Verify all pages render

```bash
npm run dev
```

Open each route and confirm it loads without console errors:

| Route | Expected |
|---|---|
| `http://localhost:3000` | Full homepage — hero, all sections, footer |

Also verify:
- Navbar is transparent on load and transitions to dark (#1C1917) on scroll
- Mobile hamburger opens/closes the animated drawer
- FAQ accordion items open and close with smooth height animation
- Active accordion item shows left border in #C2855A
- Social proof bar stats visible in #C2855A band
- CTA banner diagonal clip-path renders correctly
- All Framer Motion scroll animations fire as you scroll down

---

### 9. Environment variables (do not commit these)

Copy `.env.local.example` to `.env.local` and fill in:

```
GMAIL_USER=your-gmail@gmail.com
GMAIL_APP_PASSWORD=your-16-char-app-password
OWNER_EMAIL=alex@studygrind.com
NEXT_PUBLIC_SITE_URL=https://studygrind.com
```

To generate a Gmail App Password:
1. Go to myaccount.google.com → Security
2. Enable 2-Step Verification if not already on
3. Search "App Passwords" → create one for Mail
4. Paste the 16-character result as `GMAIL_APP_PASSWORD`

The API route at `app/api/contact/route.ts` handles everything once these are set.

---

### 10. Pre-launch checklist

- [ ] Replace `public/og-image.jpg` with branded 1200×630 social share image
- [ ] Replace all placeholder testimonials in `TestimonialsCarousel.tsx` (marked with developer_note) with real student reviews
- [ ] Update phone number `(512) 555-0193` throughout if different from actual number
- [ ] Confirm Calendly link `https://calendly.com/alexchen-studygrind` is correct and live
- [ ] Set `NEXT_PUBLIC_SITE_URL` to production URL in Vercel environment variables
- [ ] Set `GMAIL_USER` and `GMAIL_APP_PASSWORD` in Vercel → Settings → Environment Variables
- [ ] Set `OWNER_EMAIL=alex@studygrind.com` in Vercel environment variables
- [ ] Test the contact form API route end-to-end on live URL
- [ ] Verify FAQ accordion schema JSON-LD renders in page source
- [ ] Confirm LocalBusiness schema JSON-LD is in homepage source

---

## File Structure Reference

```
studygrind-tutoring/
├── app/
│   ├── globals.css              ← Tailwind v4 @theme + base styles + accordion keyframes
│   ├── layout.tsx               ← Root layout: fonts, ThemeProvider, Analytics
│   ├── page.tsx                 ← Homepage
│   └── api/contact/route.ts     ← Nodemailer form handler
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx           ← Sticky nav, transparent-to-dark, mobile drawer
│   │   └── Footer.tsx           ← 4-column dark footer
│   └── sections/
│       ├── HeroFullBleed.tsx    ← Full viewport hero, grain texture, warm glows
│       ├── SocialProofBar.tsx   ← 4 stat pills in #C2855A band
│       ├── ProblemSolutionBlock.tsx  ← 2-column problem/solution
│       ├── FeatureGrid.tsx      ← 3-column dark feature grid with Lucide icons
│       ├── TestimonialsCarousel.tsx  ← Auto-advancing 3s carousel
│       ├── FAQAccordion.tsx     ← Radix Accordion + FAQPage JSON-LD
│       └── OrderCTA_Banner.tsx  ← Full-width #C2855A CTA with clip-path
├── lib/
│   ├── animations.ts            ← All Framer Motion variants
│   ├── fonts.ts                 ← Fraunces, Plus Jakarta Sans, Lora
│   ├── utils.ts                 ← cn() utility
│   └── types/index.ts           ← Shared TypeScript interfaces
├── public/
│   └── og-image.jpg             ← 1200×630 social share image
├── .env.local.example
├── components.json
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

*StudyGrind Tutoring — Website by Schramm Sites · schrammsites.com*
