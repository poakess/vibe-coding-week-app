# Vibe Coding Week — Landing App

React + Vite + Tailwind starter for your cohort landing page.

## Quick start
```bash
pnpm install  # or npm install / yarn
pnpm dev      # or npm run dev
```

## Configure
- Set your Stripe checkout link in `.env` (build-time env for Vite):
  ```
  VITE_STRIPE_CHECKOUT_URL=https://buy.stripe.com/test_XXXXXXXX
  VITE_CONTACT_EMAIL=support@theevolved.net
  ```
- Put PDFs in `public/pdfs/` and images in `public/assets/`.

## Build & Deploy
```bash
pnpm build     # outputs to dist/
# Deploy dist/ to Vercel/Netlify or connect the repo and let them build
```

- Uses Google Fonts (Inter) via index.html.
