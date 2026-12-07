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

## Version 1.5 (2026-12-07) - Client Brand Update, Chrome Palette, 170+ MPH Spec, and 19 Categories
- Input: Client review from Chris requested official `VCG PRINTING & Signs` naming and logo from `vcgprinting.com`, `170+ MPH` wind rating, shiny chrome/silver pop with subtle color accent from shared brand sheets, and expanded service categories.
- Mission: Integrate the real `vcg-logo.jpg`, `VCG PRINTING & Signs` identity, Oakland Park FL shop details, `170+ MPH` wind specs, brushed chrome surfaces, and all 19 requested categories (Billboards/Pylons, Reverse Channel Letters, Neon, LED Digital Signage for Wall/Billboard/Monument/Pole, Boat Wraps, Yacht Signs, Auto Dealerships, Real Estate, Sandwich Boards, Yard Signs, Banners, Apparel Embroidery/Screen Printing/Sublimation, Custom Fabrication & Welding, Repair & Service, and International One-Stop Shipping).
- Execute: Updated `src/lib/vcg-data.ts`, `src/context/VcgContext.tsx`, `src/app/globals.css`, `src/app/layout.tsx`, `src/components/SiteShell.tsx`, `src/app/page.tsx`, and all inner pages.

## Version 1.6 (2026-12-07) - Exact Category Alignment and Visual Photo Carousel
- Input: Plain text pill directory on homepage looked unappealing, and client requested strictly the categories from the previous `vcgprinting.com` site plus newly requested categories (without extra invented categories).
- Mission: Restore all 15 categories from `vcgprinting.com` (`Awnings`, `Banners`, `Blade Signs`, `Boat Wraps`, `Box Signs`, `Channel Letters`, `Digital/LED`, `Fleet Wraps`, `Monument Signs`, `National Brands`, `Neon Signs`, `Parking Lot`, `Retail Signs`, `Sandwich Boards`, `Windows`) plus all newly requested client categories (`Reverse Channel Letters`, `Billboards`, `Repair & Service`, `Real Estate Signs`, `Yard Signs`, `LED Digital Signage`, `Yacht Signs`, `Auto Dealerships`, `Apparel`, `Custom Fabrication & Welding`, `International Shipping`), remove unrequested categories, download additional real photos from `vcgprinting.com`, and replace the pill box with a full-bleed photographic `CategoryCarousel` component.
- Execute: Updated `src/lib/vcg-data.ts`, `src/context/VcgContext.tsx`, `src/components/CategoryCarousel.tsx`, `src/app/page.tsx`, `src/components/SiteShell.tsx`, `src/app/signs/page.tsx`, `src/app/customizer/page.tsx`, and `src/app/admin/page.tsx`.

## Version 1.7 (2026-12-07) - Centered and Cropped VCG Logo Image
- Input: `public/images/vcg-logo.jpg` (`1040x134`) had 413px of blank trailing background on the right, making the logo look off-center and wide in the header.
- Mission: Crop `public/images/vcg-logo.jpg` to `632x105` with symmetric margins around the artwork (`X=39..627, Y=31..104`) and tighten the logo badge padding in `src/components/SiteShell.tsx`.
- Execute: Cropped `public/images/vcg-logo.jpg` and updated `src/components/SiteShell.tsx`.
