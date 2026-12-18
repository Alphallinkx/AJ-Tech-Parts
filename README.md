# AJ Tech Parts

A Next.js storefront and Payload CMS for an industrial spare-parts catalog. The database-free preview publishes illustrative content locally and disables real form submissions. 

## Run the preview

Use Node 24.22.3 or another version supported by the pinned Payload release.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To use the CMS, create a PostgreSQL database, copy `.env.example` to `.env`, and fill in the required values. Generate `PAYLOAD_SECRET` using a password manager or `openssl rand -hex 32`. Choose a unique `SEED_ADMIN_PASSWORD` of at least 14 characters.

```sh
npm run seed
npm run dev
```

Sign in at http://localhost:3000/admin with the email and password you set in `.env`. The sample email is `admin@ajtechparts.example`. Seeding adds missing demo entries. Seed an empty database for a fresh demo.

## Edit and publish

- **Products** — Upload genuine images in Media, then create a product with its part number, category, brand, fitment and specifications. Publish it to surface it in catalog searches.
- **Supplied HTML boards** — The public board routes take their layout and inline styles from `src/design/boards.json`. Product data, listing results and inquiry destinations come from Payload. CMS-only pages use the block-based page editor and draft preview.
- **Globals → Site Settings** — Replace the logo, phone, WhatsApp number, email, address, map links, hours, certification details, social links, default SEO, disclaimer and WhatsApp templates. Use an international WhatsApp number and retain the variables used by each template.
- **Globals → Header, Footer, Theme** — Edit links, footer columns and brand colors. Theme colors use six-digit hex values.
- **Admin dashboard** — Download the CSV template. Upload images first and use their exact filenames in the CSV. Save Excel workbooks as UTF-8 CSV for import. The import matches existing products by part number and writes drafts. Export products and RFQs from the dashboard.
- **Inquiries and RFQs** — Review submissions and update their status. The SMTP settings enable staff notices and customer acknowledgments.

## Replace demo content

Review all product references, names, generated photographs, machine fitment, variants, categories, stock, condition, quantities and specifications. Add current freight destinations, ports and dated transit estimates. Replace demo guides, legal wording, capabilities and quality documentation with approved copy. Supply verified contact details, the logo and production URL before enabling public indexing.

## Deployment

Set `DATABASE_URL`, `PAYLOAD_SECRET` and `NEXT_PUBLIC_SITE_URL` on Vercel or your VPS. On Vercel, configure S3-compatible persistent storage for public images and private RFQ attachments. Keep the bucket private and serve RFQ downloads through Payload authorization. For a VPS, mount persistent storage at `media/` and `rfq-files/` or configure the same S3 adapter.

Run `npm run payload -- migrate` with production environment variables before deploying the application. Use `npm run payload -- migrate:create migration-name` to generate migrations when the schema changes, and review the generated migration before deploying. Development uses schema push. Configure a scheduler for Payload's jobs run endpoint and set `CRON_SECRET` for scheduled publishes in serverless environments. Use TLS for PostgreSQL, SMTP and the public reverse proxy.

```sh
npm ci
npm run build
npm run start
```

On a Docker host, `docker build -t aj-tech-parts .` builds the image. Supply configuration with `--env-file`, map port 3000, mount persistent media directories or use S3, and run migrations as a separate release step.

## Verification

```sh
npm run typecheck
npm run lint
npx playwright install chromium
npm test
```

Set `PLAYWRIGHT_BASE_URL` to test an already-running instance. Set `PLAYWRIGHT_CMS=1` and supply the seed credentials to verify persistence and admin publishing against a disposable database. Configure an example WhatsApp number in that test database first.
