# Data Structures and Storage

This prototype uses typed seed data in `src/lib/vcg-data.ts` combined with browser `localStorage` persistence managed by `src/context/VcgContext.tsx`.

## Storage Keys
- `vcg_demo_design_version_v1`: Active UI theme (`"A"` or `"B"`).
- `vcg_demo_projects_v1`: Gallery project records (`GalleryProject[]`).
- `vcg_demo_pricing_v1`: Deposit amount, installation allowance, and per-sign base/sq-ft rates (`PricingFormula`).
- `vcg_demo_orders_v1`: Submitted deposit reservations (`OrderSubmission[]`).
- `vcg_demo_customizer_draft_v1`: Active customizer state passed to `/checkout`.

## Production WordPress Mapping
- `SIGN_TYPES` -> WordPress Custom Post Type (`sign_type`) + ACF spec fields.
- `GalleryProject` -> WordPress Custom Post Type (`sign_project`) + category taxonomy.
- `OrderSubmission` -> WooCommerce Order records with custom deposit and logo metadata.
