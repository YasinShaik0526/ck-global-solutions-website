import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const pages = [
  ['/', /Building Intelligent Digital Solutions/],
  ['/about', /About C&K Global Solutions/],
  ['/services', /Engineering Solutions for Your Business/],
  ['/products', /Business Software Products/],
  ['/products/retail-pos', /C&K Retail POS/],
  ['/industries', /Industries We Serve/],
  ['/portfolio', /Our Portfolio/],
  ['/contact', /Contact Us/],
  ['/careers', /Build useful work/],
] as const

test('primary pages use real routes and render one main view', async ({ page }) => {
  for (const [path, heading] of pages) {
    await page.goto(path)
    await expect(page.getByRole('heading', { name: heading })).toBeVisible()
    await expect(page.locator('main > *')).toHaveCount(1)
  }
})

test('typography stays readable across desktop and mobile layouts', async ({ page }) => {
  const fontSize = async (selector: string) =>
    Number.parseFloat(await page.locator(selector).first().evaluate((element) => getComputedStyle(element).fontSize))

  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/about')
  expect(await fontSize('.about-overview-copy > p:not(.section-kicker)')).toBeGreaterThanOrEqual(16)
  expect(await fontSize('.about-overview h2')).toBeGreaterThanOrEqual(28)

  await page.goto('/services')
  expect(await fontSize('.nav-links > a')).toBeGreaterThanOrEqual(15)
  expect(await fontSize('.service-overview-card h3')).toBeGreaterThanOrEqual(19)
  expect(await fontSize('.service-overview-card > p')).toBeGreaterThanOrEqual(15)

  await page.goto('/industries')
  expect(await fontSize('.industry-solution-content h3')).toBeGreaterThanOrEqual(19)
  expect(await fontSize('.industry-solution-content > p')).toBeGreaterThanOrEqual(15)
  expect(await fontSize('.other-industries-grid h3')).toBeGreaterThanOrEqual(16)

  await page.goto('/')
  expect(await fontSize('.site-footer .footer-column h2')).toBeGreaterThanOrEqual(16)
  expect(await fontSize('.site-footer .footer-column a')).toBeGreaterThanOrEqual(14)

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/services')
  expect(await fontSize('.service-page-hero h1')).toBeGreaterThanOrEqual(34)
  expect(await fontSize('.service-overview-heading h2')).toBeGreaterThanOrEqual(26)
  expect(await fontSize('.service-overview-card > p')).toBeGreaterThanOrEqual(15)
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0)

  await page.goto('/products/retail-pos')
  expect(await fontSize('.retail-pos-hero-content h2')).toBeGreaterThanOrEqual(20)
  expect(await fontSize('.retail-pos-scope')).toBeGreaterThanOrEqual(14)
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0)
})

test('service cards open complete service details', async ({ page }) => {
  await page.goto('/services')
  await expect(page.locator('.service-overview-card')).toHaveCount(5)
  await expect(page.getByRole('heading', { name: 'Fixed-Scope Projects' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Hourly Engagements' })).toBeVisible()
  const desktopCard = page.locator('.service-overview-card').filter({ has: page.getByRole('heading', { name: 'Desktop Application Development' }) })
  await desktopCard.getByRole('link', { name: 'Learn More' }).click()
  await expect(page).toHaveURL(/\/services\/desktop-applications$/)
  await expect(page.getByRole('heading', { name: /Desktop Application Development \(C# \/ WPF\)/ })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Business-Focused Desktop Applications' })).toBeVisible()
  await expect(page.getByText('Custom Windows application development')).toBeVisible()
  await expect(page.getByText('Database integration and data management')).toBeVisible()
  await expect(page.getByRole('list', { name: 'Desktop application technology stack' })).toContainText('WPF')
  await expect(page.getByRole('heading', { name: 'Solutions We Can Build' })).toBeVisible()
  await expect(page.locator('.desktop-process-section li')).toHaveCount(5)
  await expect(page.locator('.desktop-use-cases-section article')).toHaveCount(5)
  await expect(page.getByRole('link', { name: 'Discuss Your Project' })).toHaveAttribute('href', '/contact?service=desktop-applications')
})

test('products overview shows availability, product fit, and demo enquiry', async ({ page }) => {
  await page.goto('/products')
  await expect(page.getByRole('heading', { name: 'Complete Business Management Solutions' })).toBeVisible()
  const products = page.locator('.products-catalog-card')
  await expect(products).toHaveCount(3)
  await expect(products.getByText('Available', { exact: true })).toHaveCount(1)
  await expect(products.getByText('Under Development', { exact: true })).toHaveCount(2)
  await expect(page.getByText(/multi-user/i)).toHaveCount(0)
  await expect(page.locator('#restaurant-pos').getByRole('link', { name: 'View Concept' })).toHaveAttribute('href', '/products/restaurant-pos')
  await expect(page.locator('#hospital-billing').getByRole('link', { name: 'View Concept' })).toHaveAttribute('href', '/products/hospital-billing')
  await expect(page.getByRole('list', { name: 'C&K Retail POS feature highlights' })).toContainText('GST Reports')
  await expect(page.getByRole('list', { name: 'C&K Restaurant POS feature highlights' })).toContainText('KOT')
  await expect(page.getByRole('list', { name: 'C&K Hospital Billing feature highlights' })).toContainText('Patient Records')
  await expect(page.getByRole('heading', { name: 'Choose the Right Solution for Your Business' })).toBeVisible()
  await expect(page.locator('.product-implementation-section li')).toHaveCount(5)
  await expect(page.locator('.products-page-cta').getByRole('link', { name: 'Request a Demo' })).toHaveAttribute('href', '/contact?service=general&product=retail-pos')
  await expect(page.locator('#restaurant-pos').getByRole('link', { name: 'Get Updates' })).toHaveAttribute('href', '/contact?service=general&product=restaurant-pos')
  await page.locator('.products-catalog-retail-pos').getByRole('link', { name: 'Explore Retail POS' }).click()
  await expect(page).toHaveURL(/\/products\/retail-pos$/)
})

test('Retail POS page states its launch scope and excludes unconfirmed capabilities', async ({ page }) => {
  await page.goto('/products/retail-pos')
  await expect(page.getByRole('heading', { name: 'C&K Retail POS' })).toBeVisible()
  await expect(page.locator('.retail-pos-scope')).toContainText('one Windows computer and one tested mobile connection')
  await expect(page.locator('.retail-pos-feature-list li')).toHaveCount(10)
  await expect(page.locator('.retail-pos-snapshots article')).toHaveCount(3)
  await expect(page.locator('.retail-pos-modules article')).toHaveCount(6)
  await expect(page.locator('.retail-pos-categories article')).toHaveCount(6)
  await expect(page.getByText(/multi-store/i)).toHaveCount(0)
  await expect(page.getByText(/multi-user/i)).toHaveCount(0)
  await expect(page.getByText(/e-invoic/i)).toHaveCount(0)
  await expect(page.locator('.retail-pos-cta').getByRole('link', { name: 'Request a Demo' })).toHaveAttribute('href', '/contact?service=general&product=retail-pos')
})

test('Restaurant POS page presents planned capabilities as a concept and offers early access', async ({ page }) => {
  await page.goto('/products/restaurant-pos')
  await expect(page.getByRole('heading', { name: 'C&K Restaurant POS' })).toBeVisible()
  await expect(page.getByText('Under Development', { exact: true })).toBeVisible()
  await expect(page.locator('.restaurant-pos-disclaimer')).toContainText('illustrative proposals, not confirmed product capabilities')
  await expect(page.locator('.restaurant-pos-feature-list li')).toHaveCount(10)
  await expect(page.locator('.restaurant-pos-snapshots article')).toHaveCount(3)
  await expect(page.locator('.restaurant-pos-modules article')).toHaveCount(6)
  await expect(page.locator('.restaurant-pos-categories article')).toHaveCount(5)
  await expect(page.locator('.restaurant-pos-benefits-section article')).toHaveCount(5)
  await expect(page.locator('.restaurant-pos-hero-actions').getByRole('link', { name: 'Get Early Access' })).toHaveAttribute('href', '/contact?service=general&product=restaurant-pos')
  await expect(page.getByRole('link', { name: 'View Demo (Preview)' })).toHaveAttribute('href', '#restaurant-pos-previews')
})

test('Hospital Billing page labels planned capabilities and LAN deployment as unvalidated', async ({ page }) => {
  await page.goto('/products/hospital-billing')
  await expect(page.getByRole('heading', { name: 'C&K Hospital Billing' })).toBeVisible()
  await expect(page.getByText('Under Development', { exact: true })).toBeVisible()
  await expect(page.locator('.hospital-billing-disclaimer')).toContainText('LAN and multi-PC deployment are planned only')
  await expect(page.locator('.hospital-billing-disclaimer')).toContainText('architecture and product have not been validated')
  await expect(page.locator('.hospital-billing-feature-list li')).toHaveCount(10)
  await expect(page.locator('.hospital-billing-feature-list')).toContainText('planned; unvalidated')
  await expect(page.locator('.hospital-billing-snapshots article')).toHaveCount(3)
  await expect(page.locator('.hospital-billing-modules article')).toHaveCount(6)
  await expect(page.locator('.hospital-billing-categories article')).toHaveCount(4)
  await expect(page.locator('.hospital-billing-benefits-section article')).toHaveCount(5)
  await expect(page.locator('.hospital-billing-hero-actions').getByRole('link', { name: 'Get Early Access' })).toHaveAttribute('href', '/contact?service=general&product=hospital-billing')
  await expect(page.getByRole('link', { name: 'View Demo (Preview)' })).toHaveAttribute('href', '#hospital-billing-previews')
})

test('Python and API page covers backend engineering and enquiry paths', async ({ page }) => {
  await page.goto('/services/python-api-development')
  await expect(page.getByRole('heading', { name: 'Python & API Development' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Robust Backend & API Solutions with Python' })).toBeVisible()
  await expect(page.locator('.python-laptop code')).toContainText('@app.get("/items/{item_id}")')
  await expect(page.getByText('FastAPI backend and REST API development')).toBeVisible()
  await expect(page.getByText('Third-party and internal API integration')).toBeVisible()
  await expect(page.getByText('Ongoing support and enhancements')).toBeVisible()
  await expect(page.getByRole('list', { name: 'Python and API technology stack' })).toContainText('FastAPI')
  await expect(page.getByRole('heading', { name: 'Typical Use Cases' })).toBeVisible()
  await expect(page.locator('.python-process-section li')).toHaveCount(5)
  await expect(page.getByRole('heading', { name: 'Reliable, Practical and Scalable Solutions' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Discuss Your Project' })).toHaveAttribute('href', '/contact?service=python-api-development')
})

test('AI and automation page presents practical use cases and responsible delivery', async ({ page }) => {
  await page.goto('/services/ai-automation')
  await expect(page.getByRole('heading', { name: 'AI & Automation Solutions' })).toBeVisible()
  await expect(page.getByText('AI integration into existing applications')).toBeVisible()
  await expect(page.getByText('Document and information processing')).toBeVisible()
  await expect(page.getByText('API-based AI integrations with OpenAI or Azure OpenAI')).toBeVisible()
  await expect(page.getByRole('list', { name: 'AI and automation technologies' })).toContainText('Azure OpenAI')
  await expect(page.locator('#ai-use-cases .ai-use-cases-panel section')).toHaveCount(3)
  await expect(page.locator('.ai-process-section li')).toHaveCount(5)
  await expect(page.getByRole('heading', { name: 'Practical and Result-Oriented AI' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Safe & Responsible' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Discuss Your Idea' })).toHaveAttribute('href', '/contact?service=ai-automation')
})

test('software maintenance page presents support options and consulting CTA', async ({ page }) => {
  await page.goto('/services/software-maintenance')
  await expect(page.getByRole('heading', { name: 'Software Maintenance & Technical Consulting' })).toBeVisible()
  await expect(page.getByText('Application troubleshooting and bug fixing')).toBeVisible()
  await expect(page.getByText('Existing codebase assessment')).toBeVisible()
  await expect(page.getByRole('list', { name: 'Software maintenance areas of expertise' })).toContainText('C++')
  await expect(page.locator('.maintenance-engagement-panel section')).toHaveCount(4)
  await expect(page.locator('.maintenance-process-section li')).toHaveCount(5)
  await expect(page.getByRole('heading', { name: 'Keep Your Software Running at Its Best' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Get Technical Support' }).last()).toHaveAttribute('href', '/contact?service=software-maintenance')
})

test('C++ service page highlights expertise without claiming a team size', async ({ page }) => {
  await page.goto('/services/cpp-development')
  await expect(page.getByRole('heading', { name: 'C++ Development & Debugging Services' })).toBeVisible()
  await expect(page.getByText('Memory and resource management')).toBeVisible()
  await expect(page.getByText('Concurrency and multithreading support')).toBeVisible()
  await expect(page.getByText('Legacy application modernization')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'C++ Engineering Expertise' })).toBeVisible()
  await expect(page.getByText('Experienced C++ Engineering Team')).toHaveCount(0)
  await expect(page.locator('.cpp-process-section li')).toHaveCount(5)
})

test('homepage shows the supplied company project scopes', async ({ page }) => {
  await page.goto('/')
  const projects = page.getByRole('region', { name: 'Selected work.' })
  const zenvira = projects.locator('article').filter({ has: page.getByRole('heading', { name: 'Zenvira LIora' }) })
  const kindred = projects.locator('article').filter({ has: page.getByRole('heading', { name: 'Kindred Academy' }) })
  await expect(zenvira).toContainText('Website')
  await expect(zenvira).toContainText('Sales app')
  await expect(kindred).toContainText('Website')
  await expect(kindred).not.toContainText('Sales app')
})

test('header and footer load the supplied full company logo', async ({ page }) => {
  await page.goto('/')
  const headerLogo = page.locator('.site-header .brand-logo')
  const footerLogo = page.locator('.site-footer .footer-brand .brand-logo')
  await expect(headerLogo).toHaveAttribute('src', '/ck-global-solutions-logo.png')
  await expect(footerLogo).toHaveAttribute('src', '/ck-global-solutions-logo.png')
  await expect.poll(() => headerLogo.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0)
  await expect.poll(() => footerLogo.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0)
})

test('homepage product interest links keep the selected product in the enquiry', async ({ page }) => {
  let payload: Record<string, string> = {}
  await page.route('**/api/enquiry', async (route) => {
    payload = route.request().postDataJSON()
    await route.fulfill({ status: 201, contentType: 'application/json', body: JSON.stringify({ success: true }) })
  })
  await page.goto('/')
  const products = page.locator('#products')
  await expect(products.getByText('Available', { exact: true })).toBeVisible()
  await expect(products.getByText('Under Development', { exact: true })).toHaveCount(2)
  await products.getByRole('link', { name: /Register Your Interest/ }).first().click()
  await expect(page).toHaveURL(/\/contact\?service=general&product=restaurant-pos$/)
  await expect(page.getByText('Product interest: C&K Restaurant POS')).toBeVisible()
  await page.getByLabel('Name').fill('Test User')
  await page.getByLabel('Email', { exact: true }).fill('test@example.com')
  await page.getByRole('textbox', { name: 'How can we help?' }).fill('Please share product details')
  await page.getByRole('checkbox', { name: /I agree to the processing/ }).check()
  await page.getByRole('button', { name: 'Send enquiry' }).click()
  await expect(page.getByRole('status')).toContainText('enquiry was received')
  expect(payload.product).toBe('C&K Restaurant POS')
})

test('about page presents the company approach and only substantiated technology badges', async ({ page }) => {
  await page.goto('/about')
  await expect(page.getByRole('heading', { name: 'Our Mission' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Our Vision' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Our Key Focus Areas' })).toBeVisible()
  await expect(page.locator('.about-steps li')).toHaveCount(5)
  const badges = page.locator('.technology-badge')
  for (const technology of ['C++', 'C#', 'Python', 'React', 'Node.js', 'AWS', 'Microsoft Azure']) {
    await expect(badges.getByText(technology, { exact: true })).toHaveCount(1)
  }
  await expect(badges.getByText('Go', { exact: true })).toHaveCount(0)
  await expect(badges.getByText('Kubernetes', { exact: true })).toHaveCount(0)
  await page.getByRole('link', { name: 'Discuss Your Requirements' }).click()
  await expect(page).toHaveURL(/\/contact$/)
})

test('homepage FAQ opens and unknown routes show a 404 view', async ({ page }) => {
  await page.goto('/')
  await page.getByText('What services does C&K provide?', { exact: true }).click()
  await expect(page.getByText('C&K provides C++ development', { exact: false })).toBeVisible()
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

test('industries page covers six core sectors and links to relevant solutions', async ({ page }) => {
  await page.goto('/industries')
  await expect(page.getByRole('link', { name: "Let's talk" })).toHaveCount(0)
  const sectors = page.locator('.industry-solution-card')
  await expect(sectors).toHaveCount(6)
  await expect(sectors.filter({ has: page.getByRole('heading', { name: 'Retail', exact: true }) }).getByText('Retail POS available')).toBeVisible()
  await expect(sectors.filter({ has: page.getByRole('heading', { name: 'Restaurants', exact: true }) }).getByText('Under-development concept')).toBeVisible()
  await expect(sectors.filter({ has: page.getByRole('heading', { name: 'Healthcare', exact: true }) }).getByText('Under-development concept')).toBeVisible()
  await expect(sectors.filter({ has: page.getByRole('heading', { name: 'Retail', exact: true }) }).getByRole('link', { name: 'Learn More' })).toHaveAttribute('href', '/products/retail-pos')
  await expect(sectors.filter({ has: page.getByRole('heading', { name: 'Restaurants', exact: true }) }).getByRole('link', { name: 'Learn More' })).toHaveAttribute('href', '/products/restaurant-pos')
  await expect(sectors.filter({ has: page.getByRole('heading', { name: 'Healthcare', exact: true }) }).getByRole('link', { name: 'Learn More' })).toHaveAttribute('href', '/products/hospital-billing')
  await expect(page.locator('.other-industries-grid article')).toHaveCount(6)
  await expect(page.locator('.industry-benefits-grid article')).toHaveCount(5)
  await expect(page.locator('.industry-contact-cta').getByRole('link', { name: 'Discuss Your Requirements' })).toHaveAttribute('href', '/contact')
})

test('portfolio page presents capability examples and labels product availability accurately', async ({ page }) => {
  await page.goto('/portfolio')
  await expect(page.getByRole('heading', { name: 'Our Portfolio' })).toBeVisible()
  await expect(page.locator('.portfolio-card')).toHaveCount(6)
  await expect(page.locator('.portfolio-card-retail-pos').getByText('Available product')).toBeVisible()
  await expect(page.locator('.portfolio-card-restaurant-pos').getByText('Under-development concept')).toBeVisible()
  await expect(page.locator('.portfolio-card-hospital-billing').getByText('Under-development concept')).toBeVisible()
  await expect(page.locator('.portfolio-card-restaurant-pos')).toContainText('remain conceptual until implemented and validated')
  await expect(page.locator('.portfolio-card-hospital-billing')).toContainText('LAN and multi-PC deployment remain unvalidated plans')
  await expect(page.locator('.portfolio-card-retail-pos')).toContainText('one Windows computer and one tested mobile connection')
  await expect(page.locator('blockquote, .portfolio-stat, .portfolio-testimonial')).toHaveCount(0)

  await page.getByRole('button', { name: 'AI & Automation' }).click()
  await expect(page.locator('.portfolio-card')).toHaveCount(1)
  await expect(page.locator('.portfolio-card-ai-development-agents')).toBeVisible()
  await page.getByRole('button', { name: 'All Areas' }).click()
  await expect(page.locator('.portfolio-card')).toHaveCount(6)
})

test('portfolio navigation opens the dedicated capability route', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Portfolio' }).click()
  await expect(page).toHaveURL(/\/portfolio$/)
  await expect(page.getByRole('heading', { name: 'Our Portfolio' })).toBeVisible()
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
  await page.locator('#service-links').getByRole('link', { name: 'Python & API Development' }).click()
  await expect(page).toHaveURL(/\/services\/python-api-development$/)
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
})

test('navigation and layout remain usable at common screen widths', async ({ page }) => {
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 })
    for (const path of ['/', '/services', '/services/desktop-applications', '/services/python-api-development', '/services/ai-automation', '/services/software-maintenance', '/products', '/products/retail-pos', '/industries', '/portfolio', '/contact']) {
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
  await page.route('**/api/enquiry', async (route) => {
    payload = route.request().postDataJSON()
    await route.fulfill({ status: 201, contentType: 'application/json', body: JSON.stringify({ success: true }) })
  })
  await page.goto('/contact?service=python-api-development')
  await page.getByLabel('Name').fill('Test User')
  await page.getByLabel('Email', { exact: true }).fill('test@example.com')
  await page.getByRole('textbox', { name: 'How can we help?' }).fill('Test enquiry')
  await page.getByRole('checkbox', { name: /I agree to the processing/ }).check()
  await page.getByRole('button', { name: 'Send enquiry' }).click()
  await expect(page.getByRole('status')).toContainText('enquiry was received')
  expect(payload.service).toBe('python-api-development')
  await expect(page.getByRole('link', { name: 'Send on WhatsApp' })).toHaveAttribute('href', /wa\.me\/919985727179/)
})

test('contact page presents verified contact channels, enquiry paths, and location', async ({ page }) => {
  await page.goto('/contact')
  await expect(page.getByRole('heading', { name: 'Contact Us' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Send Us a Message' })).toBeVisible()
  await expect(page.locator('.contact-form')).toBeVisible()
  await expect(page.locator('.contact-information-card')).toContainText('support@ckglobals.com')
  await expect(page.locator('.contact-information-card')).toContainText('Mon – Sat, 9:00 AM – 6:00 PM (IST)')
  await expect(page.locator('.contact-channel-links').getByRole('link', { name: 'Message C and K Global on WhatsApp' })).toHaveAttribute('href', /wa\.me\/919985727179/)
  await expect(page.getByRole('link', { name: 'Schedule a Call' }).first()).toHaveAttribute('href', 'mailto:support@ckglobals.com?subject=Schedule%20a%20call')
  await expect(page.locator('.contact-inquiry-grid > a')).toHaveCount(4)
  await expect(page.locator('.contact-location-card')).toContainText('Hyderabad, Telangana, India')
  await expect(page.getByRole('img', { name: 'Illustrative location map marking Hyderabad, Telangana, India' })).toBeVisible()

  await page.locator('.contact-inquiry-grid').getByRole('link', { name: /Product Demo/ }).click()
  await expect(page).toHaveURL(/\/contact\?service=general&product=retail-pos#contact-form$/)
  await expect(page.getByText('Product interest: C&K Retail POS')).toBeVisible()
  await expect(page.getByRole('combobox', { name: 'Service', exact: true })).toHaveValue('general')
})

test('contact form retains entries when sending fails', async ({ page }) => {
  await page.route('**/api/enquiry', (route) => route.fulfill({ status: 500, contentType: 'application/json', body: '{}' }))
  await page.goto('/contact')
  await page.getByLabel('Name').fill('Test User')
  await page.getByLabel('Email', { exact: true }).fill('test@example.com')
  await page.getByRole('combobox', { name: 'Service', exact: true }).selectOption('general')
  await page.getByRole('textbox', { name: 'How can we help?' }).fill('Please contact me')
  await page.getByRole('checkbox', { name: /I agree to the processing/ }).check()
  await page.getByRole('button', { name: 'Send enquiry' }).click()
  await expect(page.getByRole('alert')).toContainText('could not confirm')
  await expect(page.getByRole('link', { name: 'Continue on WhatsApp' })).toHaveAttribute('href', /wa\.me\/919985727179/)
  await expect(page.getByRole('textbox', { name: 'How can we help?' })).toHaveValue('Please contact me')
  await expect(page.getByLabel('Name')).toHaveValue('Test User')
})

test('home and contact have no serious accessibility violations', async ({ page }) => {
  for (const path of ['/', '/contact']) {
    await page.goto(path)
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
    expect(results.violations).toEqual([])
  }
})