# Deployment and Netlify Readiness

## Build Configuration (`netlify.toml`)
- Build command: `npm run build`
- Publish directory: `.next`
- Node version: `20`
- Redirects: `/home` -> `/` (`301`) defined in `netlify.toml`.
- Custom 404: Handled by Next.js App Router default/not-found handling.

## Environment Variables
This prototype requires zero server-side API keys or secrets. No `.env` file is needed for local or Netlify preview builds.
If future integrations (such as live Stripe keys or SMTP mailers) are added, define only variable names in documentation and configure values inside Netlify Site Settings > Environment variables.

## Local Setup
1. Run `npm install`
2. Run `npm run dev` for development or `npm run build && npm run start` for production verification.
