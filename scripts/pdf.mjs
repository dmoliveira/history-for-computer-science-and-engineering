// Print the standalone editions. A virtual Pages URL keeps links portable and
// avoids embedding the builder's checkout path in PDF annotations.
import { chromium } from 'playwright'
import { eras, lessons } from '../src/content/index.ts'
import { weeks } from '../src/content/schedule.ts'
import { readFileSync, writeFileSync } from 'node:fs'
const root =
  process.env.EPOCH_PRINT_URL ||
  'https://dmoliveira.github.io/history-for-computer-science-and-engineering/'
if (!root.startsWith('https://') || !root.endsWith('/'))
  throw Error('Expected an HTTPS course URL ending in /')
const browser = await chromium.launch()
try {
  const editions = {
    reader: 1 + eras.length + lessons.length * 3,
    workbook: 1 + weeks.length * 3,
    evidence: 33,
    atlas: 9,
  }
  const anchors = new Map()
  const references = []
  const requested = process.argv.slice(2)
  if (requested.some((name) => !Object.hasOwn(editions, name)))
    throw Error('Choose reader, workbook, evidence or atlas')
  for (const [name, expected] of Object.entries(editions)) {
    if (requested.length && !requested.includes(name)) continue
    const source = 'dist/' + name + '.html'
    const html = readFileSync(source, 'utf8')
    const page = await browser.newPage()
    const documentURL = root + name + '.html'
    await page.route('**/*', (route) =>
      route.request().url() === documentURL
        ? route.fulfill({ contentType: 'text/html; charset=utf-8', body: html })
        : route.abort(),
    )
    await page.goto(documentURL)
    // Reuse the rendered HTML. A numbered citation must lead to a unique
    // element, even if the target lives in a different classroom edition.
    const { ids, links } = await page.evaluate(() => ({
      ids: Array.from(document.querySelectorAll('[id]'), (element) => element.id),
      links: Array.from(document.links, (a) => a.getAttribute('href')),
    }))
    if (new Set(ids).size !== ids.length) throw Error('Duplicate anchor in ' + source)
    anchors.set(documentURL, new Set(ids))
    for (const href of links) {
      if (href.startsWith('https://') || href.startsWith('./#/')) continue
      if (href === './' + name + '.pdf') continue // Already generated on a previous build.
      references.push({ documentURL, href })
    }
    await page.emulateMedia({ media: 'print' })
    await page.evaluate(async () => {
      await document.fonts.ready
      // Keep the same pixels and layout but use JPEG for photos in the PDF.
      // PDF viewers otherwise need full lossless rasters for each WebP.
      for (const image of document.images) {
        await image.decode()
        if (!image.src.startsWith('data:image/webp')) continue
        const canvas = document.createElement('canvas')
        canvas.width = image.naturalWidth
        canvas.height = image.naturalHeight
        canvas.getContext('2d').drawImage(image, 0, 0)
        image.src = canvas.toDataURL('image/jpeg', 0.91)
        await image.decode()
      }
    })
    const filename = 'dist/' + name + '.pdf'
    const buffer = await page.pdf({
      path: filename,
      format: 'A4',
      tagged: true,
      outline: true,
      printBackground: true,
      timeout: 90000,
    })
    await page.close()
    if (!buffer.subarray(0, 5).equals(Buffer.from('%PDF-')) || buffer.includes(Buffer.from('file:///')))
      throw Error('Check ' + filename)
    // One cover followed by whole sheets. Overflow signals an unintended extra page.
    const pages = buffer.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length
    if (pages !== expected)
      throw Error(filename + ' has ' + pages + ' pages. Inspect the printed page breaks.')
    console.log(filename, pages + ' pages, ' + Math.round(buffer.length / 1024) + ' KiB')
    const action = '<a href="./' + name + '.pdf" download>Download PDF · A4</a>'
    writeFileSync(source, html.replace('<!-- PDF_DOWNLOAD -->', action))
  }
  if (anchors.size === Object.keys(editions).length) {
    for (const { documentURL, href } of references) {
      const target = new URL(href, documentURL)
      const fragment = decodeURIComponent(target.hash.slice(1))
      target.hash = ''
      const ids = anchors.get(target.href)
      if (!href || !ids || (fragment && !ids.has(fragment)))
        throw Error('Broken classroom link from ' + documentURL + ' to ' + href)
    }
    console.log('Verified ' + references.length + ' links within and between classroom editions')
  }
} finally {
  await browser.close()
}
