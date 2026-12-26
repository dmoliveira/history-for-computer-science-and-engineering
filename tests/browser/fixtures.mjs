import { test as base, expect } from '@playwright/test'
export { expect }
export const test = base.extend({
  page: async ({ page }, use) => {
    const failures = []
    page.on('pageerror', (e) => failures.push(e.message))
    page.on('response', (r) => {
      if (r.status() >= 400) failures.push(r.status() + ' ' + r.url())
    })
    await use(page)
    expect(failures).toEqual([])
  },
})
export const goto = (page, route = '') => page.goto('./#/' + route, { waitUntil: 'domcontentloaded' })
export const button = (page, name) => page.getByRole('button', { name, exact: typeof name === 'string' })
export const slider = (page, name) => page.getByRole('slider', { name, exact: true })
export async function fit(page) {
  // With scripting disabled, Firefox can leave the page's own promise callbacks
  // pending. Read the status from Playwright so offline editions get the same check.
  await expect.poll(() => page.evaluate(() => document.fonts.status)).toBe('loaded')
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  expect(overflow, 'Horizontal overflow at ' + page.url()).toBeLessThanOrEqual(1)
}
