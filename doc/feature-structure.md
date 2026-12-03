# Feature Structure

- `/` (`src/app/page.tsx`): Home page supporting both Design A (Jones Architectural) and Design B (Executive Silver) via the topbar toggle.
- `/signs` (`src/app/signs/page.tsx`): Commercial sign division overview directory.
- `/signs/[slug]` (`src/app/signs/[slug]/page.tsx`): Individual technical spec pages for Channel Letters, Monument Signs, Pylon Signs, Dimensional Letters, Fleet Wraps, and Interior/ADA Signage.
- `/gallery` (`src/app/gallery/page.tsx`): Filterable and searchable project portfolio with spec modal.
- `/customizer` (`src/app/customizer/page.tsx`): Browser HTML5 2D sign preview with logo upload, watermark protection, and live price estimate calculator.
- `/checkout` (`src/app/checkout/page.tsx`): Fixed fabrication queue deposit checkout supporting Card/Apple Pay/Google Pay (Stripe), PayPal, and Zelle Bank Reference submission.
- `/about` (`src/app/about/page.tsx`): Company capabilities, UL standards, and served industries.
- `/contact` (`src/app/contact/page.tsx`): Commercial estimating bid request form and direct contact channels.
- `/admin` (`src/app/admin/page.tsx`): Staff queue management, logo download, Zelle confirmation, formal quote dispatch, gallery uploads, and pricing rate controls.
- `/sow-blueprint` (`src/app/sow-blueprint/page.tsx`): WordPress + WooCommerce implementation mapping reference.
