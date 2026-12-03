# VCG Printing Website - Project Plan and Version Log

## Overview
- Site name: VCG Printing
- Purpose: Commercial signage showcase, 2D browser sign customizer, dynamic preliminary budget estimator, and queue deposit reservation portal.
- Target audience: Business owners, commercial property managers, contractors, and national fleet operators.
- Hosting target: Netlify (prototype) transitioning to WordPress + WooCommerce upon design sign-off.

## Version 1.0 (2026-12-03) - Initial Prototype Build
- Created core Next.js App Router pages: `/`, `/signs`, `/signs/[slug]`, `/gallery`, `/customizer`, `/checkout`, `/about`, `/contact`, `/admin`, `/sow-blueprint`.
- Added dual UI/UX switcher (`Design A` and `Design B`) in the top toggle bar.
- Built browser HTML5 canvas 2D sign customizer with protective watermark (`PREVIEW ONLY - VCG PRINTING`) and logo upload.
- Added Stripe (Card / Apple Pay / Google Pay), PayPal, and Zelle offline bank reference deposit checkout.

## Version 1.1 (2026-12-03) - De-AI Copy, Image Optimization, and Netlify Readiness
- Input: Audited all 15 routes, copy tone, image elements, and missing repo/Netlify files.
- Mission: Remove generic AI phrasing and non-keyboard characters, replace static `<img>` tags with `next/image`, keep visual designs A and B intact, and add Netlify and `doc/` documentation files.
- Execute:
  - Task 1: Added `.gitignore`, `netlify.toml`, and `doc/` documentation files.
  - Task 2: Refined `src/lib/vcg-data.ts` copy and punctuation.
  - Task 3: Refined `src/components/SiteShell.tsx`, `src/components/ProjectVisual.tsx`, and `src/app/page.tsx` with `next/image` and plain-spoken signage copy.
  - Task 4: Refined inner pages (`/signs`, `/signs/[slug]`, `/gallery`, `/customizer`, `/checkout`, `/about`, `/contact`, `/admin`, `/sow-blueprint`).
  - Task 5: Verified production build, zero non-ASCII characters, and live local server checks.

## Version 1.2 (2026-12-03) - Boxed Layout and Centered Hero Stats
- Input: Hero metric cells on Design A were left-aligned on desktop (`sm:text-left`) and outer page sections ran close to viewport edges.
- Mission: Center hero stat items (`text-center`) and apply a WordPress-style boxed site frame (`max-w-[1220px]` centered on a `#e4e9f0` / `#dce4ee` outer backdrop) with balanced inner horizontal padding (`px-6 sm:px-10`).
- Execute: Updated `src/components/SiteShell.tsx`, `src/app/page.tsx`, and inner page container classes.

## Version 1.3 (2026-12-03) - Full-Width Sections with Contained Inner Content
- Input: Outer boxed frame constrained full-width backgrounds (header, hero, footer); user wanted full-width edge-to-edge section backgrounds with generous left/right inner content padding.
- Mission: Remove the outer boxed border/backdrop wrapper in `src/components/SiteShell.tsx` while retaining `max-w-6xl px-6 sm:px-10` inner containers across sections.
- Execute: Updated `src/components/SiteShell.tsx`.

## Version 1.4 (2026-12-03) - Fix Horizontal Overflow, Header Sizing, and Single-Line CTA Buttons
- Input: Header right button clipped at ~1100px width causing horizontal scroll, and bottom CTA buttons wrapped onto two lines.
- Mission: Eliminate horizontal overflow (`overflow-x: clip`), resize desktop nav links and CTA buttons to fit comfortably inside `max-w-6xl`, and force bottom CTA buttons onto one horizontal row (`sm:flex-nowrap whitespace-nowrap`).
- Execute: Updated `src/app/globals.css`, `src/components/SiteShell.tsx`, and `src/app/page.tsx`.
