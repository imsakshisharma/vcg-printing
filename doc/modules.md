# Application Modules

- `src/components/SiteShell.tsx`: Universal topbar (`Design A | Design B` toggle), responsive single-row header with hover dropdown for Sign Types, and universal footer with MOBRILZ.com credit.
- `src/components/ProjectVisual.tsx`: Portfolio image renderer using `next/image` for static project images and standard `<img>` fallback for user-uploaded data URLs.
- `src/context/VcgContext.tsx`: React context synchronizing design version, projects, pricing formula, order queue, and active customizer draft.
- `src/lib/vcg-data.ts`: Seed sign divisions, gallery projects, default pricing rates, sample orders, and `calculateEstimate()`.
