export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
export const normalizePart = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]/g, '')

export const categoryNames =
  'Hydraulic/Pump Drive|Hoses|Filters|Seals & Seal Kits|Bucket Parts|Bushes/Bearing Liners|Shims/Spacers/Washers|Electrical|Cabin Parts|Engine Parts|Pins|Gaskets|Cables|Bearings|Transmission & Gear Parts|Greasing|Lights & Lenses|Body Parts|Axle & Wheel Parts|Brake Parts|Solenoids|Wear Pads/Plates|U.J. Cross/Spider Kits|Column Switches|Torque Converter|Transmission & Pumps'.split(
    '|',
  )
export const demoCategories = categoryNames.map((name, i) => ({
  id: i + 1,
  name,
  slug: slug(name),
  description: `Browse ${name.toLowerCase()} for backhoe loaders and earthmoving equipment.`,
  image: `/images/part-${i % 6}.webp`,
  order: i,
}))
export const demoBrands = ['JCB', 'CAT', 'Case', 'Komatsu'].map((name, i) => ({
  id: i + 1,
  name,
  slug: slug(name),
  description: `Find replacement parts for ${name} equipment by model and part number.`,
}))
export const demoMachines = [
  'JCB 3DX',
  'JCB 4DX',
  'JCB JS200',
  'JCB 3CX',
  'JCB 430ZX',
  'JCB 4CX',
].map((name, i) => ({
  id: i + 1,
  name,
  slug: slug(name),
  description: `Find service and repair parts for the ${name}. Check the machine serial number and assembly reference before ordering.`,
  brand: demoBrands[0],
  image:
    i === 2
      ? '/images/excavator.webp'
      : i === 4
        ? '/images/wheel-loader.webp'
        : '/images/backhoe.webp',
  variants: [
    {
      years: 'Confirm by serial number',
      engine: 'Varies by market',
      pump: 'Check assembly plate',
      notes: 'Include a photo of the machine plate with your request.',
    },
  ],
  faq: [
    {
      question: 'How do I confirm fitment?',
      answer:
        'Send the model, serial number and part reference to our parts desk.',
    },
  ],
}))
export const demoDestinations = [
  'United Arab Emirates',
  'Saudi Arabia',
  'Qatar',
  'Nigeria',
  'Kenya',
  'South Africa',
].map((name, i) => ({
  id: i + 1,
  name,
  slug: slug(name),
  description: `Request a dated freight quote for spare parts shipped to ${name}.`,
  sea: 'Quoted by route',
  air: 'Quoted by route',
  ports: ['Jebel Ali', 'Jeddah', 'Hamad', 'Lagos', 'Mombasa', 'Durban'][i],
}))
export const demoGuides = [
  {
    name: 'How to identify a JCB part number',
    description:
      'Start with the number stamped on the component. Photograph the machine plate and note its serial number so the parts desk can resolve model-year differences.',
  },
  {
    name: 'Measure a hydraulic seal before ordering',
    description:
      'Record the rod diameter, bore diameter and seal profile. Include an unfolded photo of the old seal alongside a scale and describe where it sits in the assembly.',
  },
  {
    name: 'Prepare a parts list for an export quote',
    description:
      'List each reference, quantity and machine model on a separate line. Include the destination port and deadline so the quote can cover both parts and freight.',
  },
].map((item, i) => ({
  ...item,
  id: i + 1,
  slug: slug(item.name),
  category: 'Parts sourcing',
  image: `/images/part-${i}.webp`,
  author: 'AJ Tech Parts',
  publishedAt: '2026-01-01',
}))

const parts = [
  ['Hydraulic Gear Pump', '20/925327'],
  ['Hydraulic Hose Assembly', '612/01700'],
  ['Engine Oil Filter', '32/925421'],
  ['Hydraulic Cylinder Seal Kit', '991/00147'],
  ['Bucket Tooth', '531/03205'],
  ['Pivot Bush', '808/00297'],
  ['Thrust Washer', '823/00420'],
  ['Starter Relay', '716/30154'],
  ['Cab Door Latch', '123/02470'],
  ['Water Pump Assembly', '02/200370'],
  ['Bucket Pivot Pin', '811/90588'],
  ['Exhaust Manifold Gasket', '02/202411'],
  ['Throttle Control Cable', '910/48800'],
  ['Taper Roller Bearing', '907/50200'],
  ['Transmission Gear', '445/03211'],
  ['Grease Nipple Kit', '1450/0001'],
  ['Rear Work Lamp', '700/50029'],
  ['Engine Side Panel', '123/05514'],
  ['Axle Hub Seal', '904/50033'],
  ['Brake Friction Plate', '450/10224'],
  ['Transmission Solenoid', '25/220994'],
  ['Stabilizer Wear Pad', '123/06014'],
  ['Universal Joint Kit', '914/80207'],
  ['Steering Column Switch', '701/80145'],
]

export const demoProducts = parts.map(([name, partNumber], i) => ({
  id: i + 1,
  name,
  slug: slug(name),
  partNumber,
  partNumberSearch: normalizePart(partNumber),
  category: demoCategories[i],
  brands: [demoBrands[0]],
  compatibleMachines: [demoMachines[i % 6], demoMachines[(i + 1) % 6]],
  images: [{ image: `/images/part-${i < 6 ? i : i % 6}.webp` }],
  shortDescription: `Replacement ${name.toLowerCase()} for compatible earthmoving equipment. Send your machine serial number to confirm fitment.`,
  specifications: [
    { label: 'Part reference', value: partNumber },
    { label: 'Minimum order', value: '1 unit' },
  ],
  condition: 'Aftermarket',
  availability: 'On request',
  moq: 1,
  featured: i < 6,
  fastMoving: i < 5,
}))

export const demoSettings = {
  company: 'AJ Tech Parts',
  trustLine: 'EARTHMOVING SPARE PARTS • DOMESTIC & EXPORT SUPPLY',
  whatsapp: '',
  phone: '',
  email: 'sales@ajtechparts.example',
  address: 'Address to be confirmed',
  hours: 'Business hours to be confirmed',
  productTemplate:
    'Hello AJ Tech Parts, I’m interested in {productName} (Part No: {partNumber}). Link: {url}',
  generalTemplate: 'Hello AJ Tech Parts, can you help me source a spare part?',
  photoTemplate: 'Hello AJ Tech Parts, I have a photo for part identification.',
  machineTemplate:
    'Hello AJ Tech Parts, I am looking for parts for {machineName}.',
  disclaimer:
    'JCB is a registered trademark of its owner. AJ Tech Parts is an independent supplier.',
}
export const demoNav = [
  ['Products', '/products'],
  ['Brands', '/brands'],
  ['Machines', '/machines'],
  ['Export', '/export'],
  ['Guides', '/resources'],
  ['Facility', '/about'],
  ['Contact', '/contact'],
].map(([label, href]) => ({ label, href }))
export const homeBlocks = [
  {
    blockType: 'searchHero',
    eyebrow: 'JCB SPARE PARTS SPECIALIST',
    title: 'Reliable Spare Parts for\nJCB Backhoes & Excavators',
    body: 'Hydraulic, engine, transmission, seal and electrical parts for JCB 3DX, 4DX, 3CX, JS200 and other models. Search by part number or let our parts desk help confirm fitment.',
    image: '/images/hero.webp',
  },
  { blockType: 'quickLinks', title: 'Popular searches' },
  { blockType: 'marquee', title: 'Machine coverage' },
  {
    blockType: 'trustBadges',
    title: 'Sourcing and dispatch',
    items: [
      { label: 'Part-number matching' },
      { label: 'Domestic & export supply' },
      { label: 'Sea & air freight' },
    ],
  },
  {
    blockType: 'whatsAppPhotoCTA',
    eyebrow: 'PART IDENTIFICATION',
    title: 'Can’t find your part number? Send us a photo.',
    body: 'Share the part, its markings and your machine plate with our team.',
  },
  {
    blockType: 'productGrid',
    eyebrow: 'PARTS CATALOG',
    title: 'Fast-Moving Spare Parts & Components',
    limit: 6,
  },
  {
    blockType: 'machineGrid',
    eyebrow: 'MACHINE COVERAGE',
    title: 'Parts for JCB Machines',
  },
  {
    blockType: 'categoryGrid',
    eyebrow: 'SHOP BY SYSTEM',
    title: 'Explore Spare Parts by Machine System',
    limit: 12,
  },
  {
    blockType: 'capabilities',
    eyebrow: 'HOW TO ORDER',
    title: 'Order Your Part in 4 Steps',
    body: 'We check references, compatibility and availability before we quote.',
  },
  {
    blockType: 'stats',
    title: 'Catalog coverage',
    items: [
      { label: 'Component categories', value: '26' },
      { label: 'Machine models', value: '06' },
      { label: 'Export destinations', value: '06' },
    ],
  },
  {
    blockType: 'exportNetwork',
    eyebrow: '04 / EXPORT',
    title: 'Parts for your next shipment',
    body: 'Request consolidated packing, sea freight or an air shipment for urgent repairs.',
  },
  {
    blockType: 'guidesTeaser',
    eyebrow: 'TECHNICAL GUIDES',
    title: 'JCB Parts Buying Guides',
  },
  {
    blockType: 'certificates',
    title: 'Quality documentation',
    body: 'Ask our team which documents are available for your order.',
  },
  {
    blockType: 'ctaBand',
    title: 'Ready to order your JCB parts?',
    body: 'Send your references and quantities for a quote.',
    linkLabel: 'Request a quote',
    href: '/rfq',
  },
]
export const pageContent: Record<string, { title: string; body: string }> = {
  about: {
    title: 'Inside AJ Tech Parts',
    body: 'We help workshops, fleets and distributors source replacement components for JCB and compatible earthmoving machinery. Send a part number, machine model or assembly photo to start.',
  },
  'export-process': {
    title: 'Shipping & Incoterms',
    body: 'Send your parts list and destination. We confirm quantities, packing and freight options before quoting. Request LCL for consolidated sea freight, FCL for a dedicated container or air freight for urgent parts. Confirm the named place and Incoterm on your quote.',
  },
  privacy: {
    title: 'Privacy',
    body: 'We use the contact details and parts information you submit to respond to your inquiry and prepare a quotation. Contact the parts desk about information you have shared.',
  },
  terms: {
    title: 'Terms',
    body: 'Prices, availability, fitment and dispatch times are confirmed in writing on each quote. Include your machine serial number when requesting a compatibility check.',
  },
  disclaimer: { title: 'Disclaimer', body: demoSettings.disclaimer },
  products: {
    title: 'Parts catalog',
    body: 'Find your component by system or enter its part number.',
  },
  machines: {
    title: 'Spare Parts by JCB Machine',
    body: 'Select your machine to find compatible service and repair parts.',
  },
  brands: {
    title: 'Brands & Part Grades',
    body: 'Browse replacement components by equipment manufacturer.',
  },
  export: {
    title: 'JCB Spare Parts, Shipped Worldwide',
    body: 'Request consolidated shipments for maintenance schedules or urgent spares by air.',
  },
  resources: {
    title: 'JCB Parts Buying Guides',
    body: 'Practical notes on part identification, fitment and preparing a quotation.',
  },
  contact: {
    title: 'Talk to Our Parts Desk',
    body: 'Send us your question and include any part or machine references you have.',
  },
  rfq: {
    title: 'Request a Quote (RFQ)',
    body: 'Tell us where the order is going and which parts you need.',
  },
}
