import { chromium } from 'playwright'
import { preview } from 'vite'
import { AxeBuilder } from '@axe-core/playwright'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const server = await preview({ preview: { host: '127.0.0.1', port: 4173, open: false } })
const base = server.resolvedUrls.local[0]
let browser
const problems = []
async function audit(page, name) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  for (const v of violations)
    problems.push([name, v.id, v.nodes[0]?.target, v.nodes[0]?.failureSummary, v.nodes.length])
}
async function makePage(width, height, motion = 'reduce') {
  const context = await browser.newContext({
    viewport: { width, height },
    reducedMotion: motion,
    acceptDownloads: true,
  })
  const page = await context.newPage()
  page.setDefaultTimeout(6000)
  page.on('pageerror', (err) => problems.push(err.message))
  page.on('console', (msg) => {
    if (msg.type() === 'error') problems.push(msg.text())
  })
  page.on('response', (r) => {
    if (r.status() >= 400) problems.push(r.url())
  })
  await page.goto(base)
  await page.evaluate(() => document.fonts.ready)
  return page
}
async function atSection(page, id) {
  await page.waitForFunction((id) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top
    return typeof top === 'number' && top >= 0 && top <= 120
  }, id)
}

try {
  browser = await chromium.launch({ executablePath: process.env.CHROME_PATH })
  const p = await makePage(1440, 900)
  assert.equal(await p.locator('h1').count(), 1)
  assert.equal(await p.locator('.project-card').count(), 9)
  await audit(p, 'home')
  for (const link of await p.locator('.desktop-nav a').all()) {
    const href = await link.getAttribute('href')
    await link.click()
    await atSection(p, href.slice(1))
  }
  for (const link of await p.locator('a[download]').all()) {
    const [download] = await Promise.all([p.waitForEvent('download'), link.click()])
    const file = await readFile(await download.path())
    assert.deepEqual(file, await readFile('public/Jayanto-Choudhury-Resume.docx'))
    assert.equal(download.suggestedFilename(), 'Jayanto-Choudhury-Resume.docx')
  }
  assert.equal(await p.locator('a[download]').count(), 2)
  for (const [selector, target] of [
    ['a[href*="linkedin.com"]', 'https://www.linkedin.com/in/joyc7/'],
    ['a[href^="tel:"]', 'tel:+919110935278'],
    [
      'a[href*="mail.google.com"]',
      'https://mail.google.com/mail/?view=cm&fs=1&to=joychoudhury123dhn%40gmail.com',
    ],
  ]) {
    const hrefs = await p
      .locator(selector)
      .evaluateAll((els) => els.map((el) => el.getAttribute('href')))
    assert(hrefs.length >= 3)
    assert(hrefs.every((href) => href === target))
  }
  assert.equal(await p.locator('a[href^="mailto:"]').count(), 0)
  const invalid = await p.request.post(base + 'api/contact', {
    data: { name: 'Test', email: 'bad', message: 'Hello' },
  })
  assert.equal(invalid.status(), 400)
  const form = p.locator('.contact-form')
  await form.locator('button[type=submit]').click()
  assert.equal(await form.evaluate((f) => f.checkValidity()), false)
  await form.locator('[name=name]').fill('Test Person')
  await form.locator('[name=email]').fill('bad@address')
  await form.locator('[name=message]').fill('             ')
  assert.equal(await form.locator('[name=message]').evaluate((t) => t.checkValidity()), false)
  assert.equal(await form.locator('[name=email]').evaluate((t) => t.checkValidity()), false)
  await form.locator('[name=email]').fill('test@example.com')
  await form.locator('[name=message]').fill('An interview for a cloud support role.')
  assert.equal(await form.evaluate((f) => f.checkValidity()), true)
  const before = p.url()
  let attempts = 0
  await p.route('**/api/contact', async (route) => {
    const req = route.request()
    assert.equal(req.method(), 'POST')
    assert.deepEqual(req.postDataJSON(), {
      name: 'Test Person',
      email: 'test@example.com',
      message: 'An interview for a cloud support role.',
      website: '',
    })
    attempts++
    await route.fulfill({ status: 200, json: { sent: attempts > 1 } })
  })
  await form.locator('button[type=submit]').click()
  await p.getByText(/form is temporarily unavailable/).waitFor()
  assert.equal(
    await form.locator('[name=message]').inputValue(),
    'An interview for a cloud support role.',
  )
  assert.equal(await form.locator('[name=email]').inputValue(), 'test@example.com')
  await form.locator('button[type=submit]').click()
  await p.getByText('Message sent successfully.').waitFor()
  assert.equal(p.url(), before)
  assert.equal(attempts, 2)
  assert.equal(await form.isVisible(), false)
  await p.getByRole('button', { name: 'Send another message' }).click()
  assert.equal(await form.locator('[name=message]').inputValue(), '')
  await p.unroute('**/api/contact')
  await p.locator('footer a[href="#/projects"]').click()
  await p.waitForURL('**/#/projects')
  await p.reload()
  await p.locator('.archive').waitFor()
  assert.equal(await p.locator('.project-card').count(), 16)
  assert.equal(await p.locator('.live').count(), 13)
  const urls = await p.locator('.live').evaluateAll((links) => links.map((l) => l.href))
  assert.equal(new Set(urls).size, 13)
  for (const img of await p.locator('.media img').all()) {
    await img.scrollIntoViewIfNeeded()
    await img.evaluate((i) => i.decode())
    assert.equal(await img.evaluate((i) => i.naturalWidth), 720)
  }
  await audit(p, 'archive')
  for (const btn of await p.locator('.project-card button').all()) {
    await btn.click()
    await p.locator('dialog[open]').waitFor()
    assert(await p.locator('dialog h2').textContent())
    if ((await p.locator('dialog h2').textContent()).includes('RideBasket'))
      await audit(p, 'dialog')
    await p.keyboard.press('Escape')
    await p.locator('dialog').waitFor({ state: 'detached' })
    assert(await btn.evaluate((b) => b === document.activeElement))
  }
  for (const filter of await p.locator('.filters button').all()) {
    await filter.click()
    assert((await p.locator('.project-card').count()) > 0)
  }
  await p.getByRole('searchbox').fill('unmatched abc')
  await p.getByText('Clear search and filters').click()
  await p.getByRole('searchbox').fill('Kotlin')
  assert.equal(await p.locator('.project-card').count(), 1)
  await p.locator('.desktop-nav a[href="#skills"]').click()
  await atSection(p, 'skills')
  await p.reload()
  await atSection(p, 'skills')
  console.log(
    'Navigation, résumé, contact links, validation, simulated form retry and success, archive, screenshots and dialogs passed.',
  )
  for (const w of [
    320, 360, 375, 390, 430, 540, 640, 768, 820, 912, 1024, 1080, 1280, 1366, 1440, 1920, 2560,
  ]) {
    await p.setViewportSize({ width: w, height: w >= 1000 ? 840 : 820 })
    await p.evaluate(() => window.scrollTo(0, 0))
    await p.waitForTimeout(85)
    const overflow = await p.evaluate(() =>
      Array.from(
        document.querySelectorAll(
          'main,header,footer,.card,.hero-copy,.btn,.role,.contact-links,.card-actions,.topbar,.section-heading,.mobile-nav,.skills-grid,.education,.hero-actions,.intro',
        ),
      )
        .filter((e) => e.scrollWidth > e.clientWidth + 2)
        .map((e) => [e.className, e.scrollWidth, e.clientWidth]),
    )
    if (overflow.length) problems.push([w, overflow])
    if (w === 390 || w === 820) {
      await p.getByRole('button', { name: 'Open menu' }).click()
      await p.locator('#mobile-nav a[href="#experience"]').click()
      await atSection(p, 'experience')
      await p.getByRole('button', { name: 'Open menu' }).click()
      await p.keyboard.press('Escape')
      await p.locator('#mobile-nav').waitFor({ state: 'detached' })
      if (w === 390) await audit(p, 'phone')
    }
  }
  const animated = await makePage(1280, 800, 'no-preference')
  await animated.getByText('Explore My Work').click()
  await atSection(animated, 'projects')
  await animated.waitForTimeout(900)
  assert.equal(
    await animated
      .locator('.project-card')
      .first()
      .evaluate((e) => getComputedStyle(e.parentElement).opacity),
    '1',
  )
  console.log('Responsive checks and motion passed.')
  console.log('Audit / runtime issues', JSON.stringify(problems))
  assert.equal(problems.length, 0)
} finally {
  await browser?.close()
  await server.close()
}
