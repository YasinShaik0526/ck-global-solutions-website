import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const pages = [
  ['/', /AI-enabled software/],
  ['/about', /Technology and people/],
  ['/services', /Solutions across/],
  ['/industries', /Cross-industry experience/],
  ['/contact', /Build your next solution/],
  ['/careers', /Build useful work/],
] as const

test('primary pages use real routes and render one main view', async ({ page }) => {
  for (const [path, heading] of pages) {
    await page.goto(path)
    await expect(page.getByRole('heading', { name: heading })).toBeVisible()
    await expect(page.locator('main > *')).toHaveCount(1)
  }
})

test('service cards open complete service details', async ({ page }) => {
  await page.goto('/services')
  await page.getByRole('link', { name: 'View AI & Custom Software details' }).click()
  await expect(page).toHaveURL(/\/services\/ai-custom-software$/)
  await expect(page.getByRole('heading', { name: 'What we deliver' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Capabilities' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Expected outcome' })).toBeVisible()
})

test('homepage shows the supplied company project scopes', async ({ page }) => {
  await page.goto('/')
  const projects = page.getByRole('region', { name: 'Projects in focus.' })
  const zenvira = projects.locator('article').filter({ has: page.getByRole('heading', { name: 'Zenvira LIora' }) })
  const kindred = projects.locator('article').filter({ has: page.getByRole('heading', { name: 'Kindred Academy' }) })
  await expect(zenvira).toContainText('Website')
  await expect(zenvira).toContainText('Sales app')
  await expect(kindred).toContainText('Website')
  await expect(kindred).not.toContainText('Sales app')
})

test('homepage FAQ opens and unknown routes show a 404 view', async ({ page }) => {
  await page.goto('/')
  await page.getByText('What services does C&K provide?', { exact: true }).click()
  await expect(page.getByText('C&K provides AI-enabled custom software', { exact: false })).toBeVisible()
  await page.goto('/missing-page')
  await expect(page.getByRole('heading', { name: 'Page not found.' })).toBeVisible()
})

test('pages do not overflow horizontally', async ({ page }) => {
  for (const [path] of pages) {
    await page.goto(path)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBe(0)
  }
})

test('industries page loads its image asset', async ({ page }) => {
  await page.goto('/industries')
  const image = page.getByRole('img', { name: 'Abstract illustration of connected technology, industry, cloud, and healthcare systems' })
  await expect(image).toBeVisible()
  await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0)
})

test('service navigation works with keyboard and closes after selection', async ({ page }) => {
  await page.goto('/')
  const mobileMenu = page.getByRole('button', { name: 'Open navigation' })
  if (await mobileMenu.isVisible()) await mobileMenu.click()

  const toggle = page.getByRole('button', { name: 'Service links' })
  await toggle.focus()
  await page.keyboard.press('Enter')
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await expect(toggle).toBeFocused()

  await toggle.click()
  await page.locator('#service-links').getByRole('link', { name: 'Cloud & Transformation' }).click()
  await expect(page).toHaveURL(/\/services\/cloud-transformation$/)
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
})

test('navigation and layout remain usable at common screen widths', async ({ page }) => {
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 })
    for (const path of ['/', '/services', '/industries', '/contact']) {
      await page.goto(path)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      expect(overflow, `${path} at ${width}px`).toBe(0)
    }
    await page.evaluate(() => window.scrollTo({ top: 500, behavior: 'instant' }))
    await expect.poll(async () => (await page.locator('.site-header').boundingBox())?.y).toBe(0)
  }
})

test('contact form sends a qualified enquiry and exposes WhatsApp fallback', async ({ page }) => {
  let payload: Record<string, string> = {}
  await page.route('https://formsubmit.co/ajax/**', async (route) => {
    payload = route.request().postDataJSON()
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ success: 'true' }) })
  })
  await page.goto('/contact?service=cloud-transformation')
  await page.getByLabel('Name').fill('Test User')
  await page.getByLabel('Email', { exact: true }).fill('test@example.com')
  await page.getByLabel('How can we help?').fill('Test enquiry')
  await page.getByText('I agree to the processing').click()
  await page.getByRole('button', { name: 'Send enquiry' }).click()
  await expect(page.getByRole('status')).toContainText('sent successfully by email')
  expect(payload.service).toBe('cloud-transformation')
  await expect(page.getByRole('link', { name: 'Send on WhatsApp' })).toHaveAttribute('href', /wa\.me\/919985727179/)
})

test('contact form retains entries when sending fails', async ({ page }) => {
  await page.route('https://formsubmit.co/ajax/**', (route) => route.fulfill({ status: 500, contentType: 'application/json', body: '{}' }))
  await page.goto('/contact')
  await page.getByLabel('Name').fill('Test User')
  await page.getByLabel('Email', { exact: true }).fill('test@example.com')
  await page.getByRole('combobox', { name: 'Service', exact: true }).selectOption('general')
  await page.getByLabel('How can we help?').fill('Please contact me')
  await page.getByText('I agree to the processing').click()
  await page.getByRole('button', { name: 'Send enquiry' }).click()
  await expect(page.getByRole('alert')).toContainText('could not send')
  await expect(page.getByLabel('How can we help?')).toHaveValue('Please contact me')
  await expect(page.getByLabel('Name')).toHaveValue('Test User')
})

test('home and contact have no serious accessibility violations', async ({ page }) => {
  for (const path of ['/', '/contact']) {
    await page.goto(path)
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
    expect(results.violations).toEqual([])
  }
})