import { test, expect, fit } from './fixtures.mjs'
import { exhibits } from '../../src/content/archive.ts'

test('The picture sheets keep every photo and guided reading available without scripts', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 360, height: 780 },
  })
  try {
    await page.goto('./atlas.html')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Picture sheets')
    await expect(page.locator('article.source-sheet')).toHaveCount(exhibits.length)
    await expect(page.locator('figure img')).toHaveCount(9)
    await expect(page.locator('article ol li')).toHaveCount(24)
    const sources = await page
      .locator('figure img')
      .evaluateAll((photos) =>
        photos.map((image) => [
          image.src.startsWith('data:image/'),
          image.naturalWidth,
          image.naturalHeight,
          image.alt,
        ]),
      )
    expect(sources).toEqual(
      exhibits.flatMap((item) => item.images.map((p) => [true, p.width, p.height, p.alt])),
    )
    await page.locator('nav a[href="#photograph"]').click()
    await expect(page.locator('#photograph figure img')).toHaveCount(2)
    await page.locator('#photograph summary').click()
    await expect(page.locator('#photograph details')).toContainText(exhibits[6].scope)
    await fit(page)
    await page.locator('#photograph a[href="./reader.html#photograph"]').click()
    await expect(page.locator('article#photograph h2')).toHaveText('What was outside the frame?')
  } finally {
    await page.close()
  }
})
