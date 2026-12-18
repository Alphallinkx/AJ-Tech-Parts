import { test, expect } from '@playwright/test'

test('exact part search opens the product board and pre-fills the quote board', async ({
  page,
}) => {
  await page.goto('/')
  await expect(
    page.getByRole('heading', {
      level: 1,
      name: /reliable spare parts for jcb backhoe/i,
    }),
  ).toBeVisible()
  await page.locator('#q').fill('32-925421')
  await page
    .locator('form[action="/search"]')
    .getByRole('button', { name: /search/i })
    .click()
  await expect(page.getByText('EXACT PART NUMBER MATCH')).toBeVisible()
  await page.getByRole('link', { name: 'Specs & Details' }).first().click()
  await expect(
    page.getByRole('heading', { level: 1, name: 'Engine Oil Filter' }),
  ).toBeVisible()
  await expect(
    page.getByText('32/925421', { exact: true }).first(),
  ).toBeVisible()
  await page.getByRole('button', { name: 'JCB 3CX', exact: true }).click()
  await page.getByRole('button', { name: 'Increase quantity' }).click()
  await expect(page.locator('[data-dc-qty]')).toHaveText('2')
  if (process.env.PLAYWRIGHT_CMS) {
    const href = await page.locator('[data-dc-whatsapp]').getAttribute('href')
    expect(new URL(href!).searchParams.get('text')).toContain(
      '2 × Engine Oil Filter',
    )
  }
  await page
    .getByRole('link', { name: 'Send Parts List', exact: true })
    .first()
    .click()
  await expect(page.getByLabel('Part number row 1')).toHaveValue('32/925421')
  await expect(page.getByLabel('Machine row 1')).toHaveValue('JCB 3CX')
  await expect(page.getByLabel('Quantity row 1')).toHaveValue('2')
  await page.getByRole('button', { name: /add another part/i }).click()
  await expect(page.getByLabel('Part number row 4')).toBeVisible()
  await page.getByLabel('Remove row 4').click()
  await expect(page.getByLabel('Part number row 4')).toHaveCount(0)
  if (process.env.PLAYWRIGHT_CMS) {
    const attachment = `parts-${Date.now()}.csv`
    await page.locator('#r-file').setInputFiles({
      name: attachment,
      mimeType: 'text/csv',
      buffer: Buffer.from('partNumber,quantity\n32/925421,2\n'),
    })
    await page.getByLabel('Full name *').fill('Alex Workshop')
    await page.getByLabel('Phone / WhatsApp *').fill('+1 202 555 0143')
    await page.getByLabel('Delivery city & country *').fill('Nairobi, Kenya')
    await page.waitForTimeout(1150)
    await page.getByRole('button', { name: /submit quote request/i }).click()
    await expect(
      page.getByRole('heading', { name: 'Quote request received' }),
    ).toBeVisible()
    await expect(page.getByText(/AJ-RFQ-/)).toBeVisible()
    const download = await page.request.get('/api/rfq-files/file/' + attachment)
    expect([401, 403, 404]).toContain(download.status())
  }
})

test('contact validates and accepts a reply by phone', async ({ page }) => {
  await page.goto('/contact')
  await page.getByRole('button', { name: /send inquiry/i }).click()
  await expect(page.locator('.dc-status')).toContainText(
    'Enter a phone number and message.',
  )
  await page.getByLabel('Full name *').fill('Alex Workshop')
  await page.getByLabel('Phone / WhatsApp *').fill('+1 202 555 0143')
  await page
    .getByLabel('Message *')
    .fill('Please quote a replacement filter for our workshop.')
  await page.waitForTimeout(1150)
  await page.getByRole('button', { name: /send inquiry/i }).click()
  if (process.env.PLAYWRIGHT_CMS)
    await expect(
      page.getByRole('heading', { name: /inquiry sent/i }),
    ).toBeVisible()
  else
    await expect(page.locator('.dc-status')).toContainText(
      'unavailable in the demo',
    )
})

test('mobile navigation and archive filters match the supplied boards', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/')
  await page
    .getByRole('navigation', { name: 'Main', exact: true })
    .getByRole('link', { name: 'Products', exact: true })
    .click()
  await page.locator('aside a[href="/parts/filters"]').click()
  const search = page.getByLabel('Search in category')
  await search.fill('32/925421')
  await search.press('Enter')
  await expect(
    page.getByRole('heading', { name: 'Engine Oil Filter' }),
  ).toBeVisible()
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(360)
})

test('admin publishing updates the public catalog', async ({ request }) => {
  test.skip(
    !process.env.PLAYWRIGHT_CMS,
    'Requires the seeded Postgres test database.',
  )
  const auth = await request.post('/api/users/login', {
    data: {
      email: process.env.SEED_ADMIN_EMAIL,
      password: process.env.SEED_ADMIN_PASSWORD,
    },
  })
  expect(auth.ok()).toBeTruthy()
  const { token } = await auth.json()
  const headers = { authorization: 'JWT ' + token }
  const category = await (await request.get('/api/categories?limit=1')).json()
  const media = await (await request.get('/api/media?limit=1')).json()
  const suffix = Date.now()
  const path = 'test-filter-' + suffix
  expect((await request.get('/products/' + path)).status()).toBe(404)
  const response = await request.post('/api/products', {
    headers,
    data: {
      name: 'Test Filter ' + suffix,
      slug: path,
      partNumber: 'TEST-' + suffix,
      category: category.docs[0].id,
      images: [{ image: media.docs[0].id }],
      _status: 'published',
    },
  })
  expect(response.ok(), await response.text()).toBeTruthy()
  const created = await response.json()
  try {
    await expect
      .poll(async () => (await request.get('/products/' + path)).status())
      .toBe(200)
  } finally {
    await request.delete('/api/products/' + created.doc.id, { headers })
  }
})

test('Contact Us and Request a Quote are reachable from the homepage', async ({
  page,
}) => {
  for (const width of [1440, 320]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const header = page.locator('.dc-site-header')
    await header.getByRole('link', { name: 'Contact Us', exact: true }).click()
    await expect(page).toHaveURL(/\/contact$/)
    await expect(
      page.getByRole('heading', { name: 'Talk to Our Parts Desk' }),
    ).toBeVisible()
    await expect(page.getByLabel('Full name *')).toBeVisible()
    await header
      .getByRole('link', { name: 'Request a Quote (RFQ)', exact: true })
      .click()
    await expect(page).toHaveURL(/\/rfq$/)
    await expect(
      page.getByRole('heading', { name: 'Request a Quote (RFQ)' }),
    ).toBeVisible()
    await expect(page.getByLabel('Description row 1')).toHaveValue('')
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width)
  }

  await page.goto('/Contact.dc.html')
  await expect(page).toHaveURL(/\/contact$/)
  await page.goto('/Rfq.dc.html')
  await expect(page).toHaveURL(/\/rfq$/)
})

test('catalog combines facets, removes individual filters and clears category results', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/parts/filters')
  await page.getByLabel('Search in category').fill('32/925421')
  const form = page.locator('#catalog-filters')
  await form.getByLabel('JCB 3DX', { exact: true }).check()
  await form.getByLabel('JCB JS200', { exact: true }).check()
  await form.getByLabel('JCB', { exact: true }).check()
  await form.getByLabel('Available on order').check()
  await form.getByRole('button', { name: 'Apply filters' }).click()
  await expect(
    page.getByRole('heading', { name: 'Engine Oil Filter' }),
  ).toBeVisible()
  const params = new URL(page.url()).searchParams
  expect(params.getAll('machine')).toHaveLength(2)
  expect(params.get('availability')).toBe('On request')

  await page.getByRole('link', { name: 'Remove JCB JS200 filter' }).click()
  await expect(page.getByText('No parts match these filters.')).toBeVisible()
  await page.getByRole('link', { name: 'Clear all', exact: true }).click()
  await expect(page).toHaveURL(/\/parts\/filters$/)
  await expect(
    page.getByRole('heading', { name: 'Engine Oil Filter' }),
  ).toBeVisible()

  await page.goto('/products')
  await page.getByLabel('Sort by').selectOption('name-desc')
  await expect(page).toHaveURL(/sort=name-desc/)
  await page
    .getByRole('navigation', { name: 'Pagination' })
    .getByRole('link', { name: '2', exact: true })
    .click()
  await expect(page).toHaveURL(/sort=name-desc&page=2/)
  await expect(page.getByLabel('Sort by')).toHaveValue('name-desc')
})

test('brand, export, legal and legacy links open the intended pages', async ({
  page,
  request,
}) => {
  await page.goto('/brands')
  await page.locator('a[href="/brands/jcb"]').click()
  await expect(
    page.getByRole('heading', { name: 'JCB', exact: true }),
  ).toBeVisible()
  await page.goto('/export')
  await page.getByRole('link', { name: 'Kenya', exact: true }).click()
  await expect(
    page.getByRole('heading', { name: 'Kenya', exact: true }),
  ).toBeVisible()
  await page.goto('/machines')
  await page.locator('#sn').fill('JCB3DX123')
  await page.getByRole('button', { name: /request a match/i }).click()
  await expect(page.getByLabel('Notes', { exact: true })).toHaveValue(
    'Machine serial number: JCB3DX123',
  )
  await page.getByRole('link', { name: 'Privacy Policy', exact: true }).click()
  await expect(page).toHaveURL(/\/privacy$/)
  expect((await request.get('/sitemap.xml')).ok()).toBeTruthy()
  await page.goto('/pages/Guides.dc.html')
  await expect(page).toHaveURL(/\/resources$/)
  await page.goto('/parts')
  await expect(page).toHaveURL(/\/products$/)
})
