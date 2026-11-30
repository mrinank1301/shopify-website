# NORTHLINE Shopify storefront

A server-rendered Shopify storefront built on the current Hydrogen 2026.10 library, React Router, TypeScript, Tailwind CSS, and Shopify Oxygen. It starts against Shopify's tokenless mock catalog and can be connected to a live Headless storefront when credentials are available.

## Project structure

```text
app/
  components/       Shared navigation, product, collection, cart, and analytics UI
  lib/              Shopify clients, request handlers, sessions, and domain helpers
  routes/           React Router file-based storefront routes
  root.tsx          Document shell, middleware, global layout, and error boundary
  app.css            Tailwind entry point and app-specific styles
public/              Static icons and public assets
.github/workflows/   Validation and Oxygen deployment
server.ts            Oxygen-compatible Worker entry
```

Commerce operations use the Hydrogen 2026.10 request handlers and typed Storefront API client. The cart and Customer Account handlers run before React Router; Shopify redirects run after app 404 responses. Customer tokens and session state remain server-side.

## Requirements

- Node.js 24 (or Node.js 22.22 or newer)
- npm
- A Shopify Headless storefront for live catalog, account, and checkout behavior

## Local development

```powershell
npm ci
Copy-Item .env.example .env
npm run dev
```

The included `.env.example` selects `mock.shop`, so the storefront can render without credentials. Mock data supports catalog browsing and cart flows; Shopify hosted checkout and Customer Account login require a real store.

When connected to a live store, the homepage also shows four clearly labeled demo products after the real products while the catalog is being populated. Each demo links to a sample detail page with a description and selectable presentation options. Demo prices and options are fictional; the samples have no Shopify inventory, cart, or checkout action. Set `SHOW_DEMO_PRODUCTS=0` in the Oxygen environment to hide them once the live catalog is ready. The public mock catalog used for local development does not get duplicate demo cards.

### Connect a Shopify store

1. Create a storefront in Shopify's Headless or Hydrogen sales channel and grant Storefront API access.
2. Authenticate the Shopify CLI, then run `npx shopify hydrogen link` and `npx shopify hydrogen env pull`.
3. Keep `.env` out of version control. Never expose a private Storefront API token or Customer Account session secret to browser code.
4. Configure Customer Account API credentials in Shopify. For local OAuth, register an HTTPS origin, `/account/authorize` callback, and logout URL, then use `npm run dev:https`.
5. Add the store's main menu and footer menu in Shopify. Replace the sample NORTHLINE identity and editorial content with approved brand assets and copy.

## Commands

```bash
npm run dev          # Hydrogen skills check and React Router dev server
npm run dev:https    # Local HTTPS for Customer Account OAuth
npm run typecheck    # Route types, TypeScript, and Hydrogen GraphQL validation
npm run lint         # ESLint
npm run format       # Prettier
npm run format:check # Verify formatting
npm run build        # Production assets and Oxygen Worker
npm run preview      # Build and preview the production output
npm run deploy       # Deploy to Shopify Oxygen
```

## Deployment

The production bundle targets Shopify Oxygen and contains `dist/client` plus the Worker in `dist/server`. The Shopify-created GitHub Actions workflow at `.github/workflows/oxygen-deployment-1000186978.yml` deploys on pushes. It reads the Oxygen deployment token from the GitHub secret `OXYGEN_DEPLOYMENT_TOKEN_1000186978` and passes it to Shopify CLI as `SHOPIFY_HYDROGEN_DEPLOYMENT_TOKEN`.

Oxygen injects linked storefront variables at runtime. Preview the deployment and verify catalog, market, cart, checkout, login, and consent behavior before attaching a production domain.

## Launch checklist

- Link the intended Shopify store and verify products, collections, availability, market pricing, and navigation menu handles.
- Register Customer Account API production URLs and confirm the full sign-in and sign-out round trip.
- Add approved About, Contact, shipping, returns, privacy, and terms content in Shopify.
- Confirm analytics consent settings, sitemap and robots behavior, and Oxygen production secrets.
- Test mobile navigation, collection filters, product variants, cart changes, checkout, and account pages on an Oxygen preview.

The storefront has not been linked to a live Shopify store or deployed. Live checkout, customer authentication, and deployment require the store's credentials and Oxygen settings.
