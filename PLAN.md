# AJ Tech Parts — industrial spare-parts catalog

1. Establish the Next.js, Turbopack, Payload, Postgres and Tailwind foundation.
2. Model products, categories, brands, machines, destinations, guides, pages, certificates, media, users, inquiries and RFQs. Seed the catalog and inspect admin.
3. Build the logo, header, search dialog, footer, site shell and motion primitives.
4. Deliver the home page, all catalog and editorial routes, product detail, search, contact and RFQ.
5. Exercise publishing and inquiries against Postgres, then verify browser, responsive and production behavior.

## Sitemap

Home · Products → Categories → Product · Machines → Model · Brands → Brand · Export → Destination · Export process · Resources → Guide · About · RFQ · Contact · Search · Privacy · Terms · Disclaimer · Admin.

## Content relationships

Products belong to one category and relate to multiple brands and machines. Categories can nest. Products link to public media, related products and SEO fields. RFQs link to private uploads. Pages reference a repeatable layout of configurable blocks. Site Settings, Header, Footer, Theme and Announcement Bar provide shared configuration.

## Components and blocks

Logo, header, mega navigation, search palette, footer, product card, gallery, specification table, filters, pager, contact form and RFQ wizard. Page blocks include Hero, Search Hero, Quick Links, Marquee, Trust Badges, Photo Identification, Product Grid, Machine Grid, Category Grid, Export Network, Capabilities, Stats, Guide Teaser, Certificates, CTA, FAQ, Image and Text, Rich Text, Gallery, Steps and Divider.

```mermaid
erDiagram
    CATEGORY ||--o{ PRODUCT : classifies
    CATEGORY o|--o{ CATEGORY : contains
    BRAND }o--o{ PRODUCT : supplies
    BRAND ||--o{ MACHINE : identifies
    MACHINE }o--o{ PRODUCT : fits
    MEDIA }o--o{ PRODUCT : illustrates
    PAGE ||--o{ BLOCK : arranges
    RFQ ||--o{ PRIVATE_UPLOAD : contains
```
