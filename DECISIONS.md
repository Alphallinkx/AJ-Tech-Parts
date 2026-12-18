# Decisions

- The reference defines the navigation and feature set. The AJ monogram, oxidized yellow machinery photography, warm paper and precise red accents define an original visual system.
- Seed data and generated catalog photography are illustrative. Compatibility, stock, business details and shipping commitments must be confirmed by the owner.
- A database-free demo uses the same seed records as the CMS so the public catalog can be previewed before provisioning Postgres.
- Use Next's opt-in function caching for CMS reads. Full Cache Components support for Payload admin is upstream-dependent.
- The embedded image has no attached local PNG. The vector is traced from the supplied mark and exported as the fallback PNG.

- The default hero ships with pre-encoded AVIF crops for mobile, tablet and desktop. A replacement image in the CMS uses Next.js image optimization.
- The import format is UTF-8 CSV. Updating existing products through the importer saves drafts so publishing remains an explicit editorial action.
- The npm lockfile overrides vulnerable transitive versions of esbuild, Happy DOM and DOMPurify while retaining the pinned Next.js and Payload versions.

## Supplied storefront design

The public storefront uses the supplied light navigation, red and charcoal hero, overlapping search panel, rounded cards, catalog sidebar and quote-first layout. Payload supplies product records, page content, navigation and contact details. The quote screen carries the visual treatment of the board while retaining validation, shipping fields and private attachments.

The archive supplied two logo files and image placeholders. The supplied logos are in `public/images/brand-dark.png` and `public/images/brand-light.png`. Built-in ImageGen produced an illustrative photo sheet of a backhoe, tracked excavator, wheel loader and clean spare-parts warehouse aisle, with natural daylight and no branding. Its crops are `public/images/backhoe.webp`, `public/images/excavator.webp`, `public/images/wheel-loader.webp` and `public/images/warehouse.webp`. The warehouse image illustrates the trade.
Built-in ImageGen also supplied `public/images/export-shipment.webp`, an illustration of strapped timber cases, wrapped machine components and a loading bay in cool daylight.

## Direct board rendering

The exact-layout routes render the supplied board markup and inline styles. Local rendering expands the board’s display directives and wires the controls to the catalog and CMS. Missing artwork slots use the source placeholders. The two-section RFQ board supports editable rows, quantity and machine handoff, and private attachments. The contact and quote boards accept a phone number without an email address.
