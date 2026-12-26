// Capture only the teaching diagram from each live experiment.
// Run after npm run build and npx playwright install chromium.
import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright'
import { preview } from 'vite'
import { eras } from '../src/content/index.ts'
const dir = 'public/labs'
mkdirSync(dir, { recursive: true })
const server = await preview({ preview: { host: '127.0.0.1', port: 5278, strictPort: true } })
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1400, height: 1100 }, deviceScaleFactor: 1.5 })
  for (const { id } of eras) {
    if (process.argv.length > 2 && !process.argv.slice(2).includes(id)) continue
    await page.goto('http://127.0.0.1:5278/#/lab/' + id)
    const board = page.locator('.board')
    await board.waitFor()
    if (id === 'origins')
      for (let i = 0; i < 4; i++) await page.locator('.controls button').first().click()
    if (id === 'industry') await page.getByRole('slider', { name: 'Repeats' }).press('End')
    if (id === 'digital')
      for (let i = 0; i < 2; i++) await page.getByRole('button', { name: 'Step', exact: true }).click()
    if (id === 'empires') await board.locator('canvas').waitFor()
    await page.addStyleTag({
      content: `
    .board{background-clip:border-box!important;min-height:0!important;border:0!important;border-radius:0!important;
      width:520px!important;height:426px!important;display:grid!important;align-content:center!important;justify-items:center!important}
    .board.stone{display:block!important}
    .board>svg{width:100%!important;padding:0!important;max-height:413px!important}
    .board.loom-board>svg{height:419px!important}
    .board.dig svg{height:426px!important;max-height:426px!important;width:auto!important}
    .board.dig{width:634px!important;justify-content:center!important}
    .board.stone canvas{width:520px!important;height:426px!important;min-height:0!important}
    .board .model-bar,.board .legend,.board p,.board .outputs{display:none!important}
    .board .tape{font-size:54px!important;padding:0 10px 12px!important}
   `,
    })
    await page.evaluate(async () => {
      await document.fonts.ready
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
    })
    await board.screenshot({ path: dir + '/' + id + '.jpg', quality: 94, animations: 'disabled' })
    console.log(id)
  }
} finally {
  await browser.close()
  await server.close()
}
