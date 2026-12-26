// Print the standalone editions. A virtual Pages URL keeps links portable and
// avoids embedding the builder's checkout path in PDF annotations.
import { chromium } from 'playwright'
import { readFileSync, writeFileSync } from 'node:fs'
const root =
  process.env.EPOCH_PRINT_URL ||
  'https://dmoliveira.github.io/history-for-computer-science-and-engineering/'
if (!root.startsWith('https://') || !root.endsWith('/'))
  throw Error('Expected an HTTPS course URL ending in /')
const browser = await chromium.launch()
try {
  const editions = { reader: 73, workbook: 73, evidence: 33, atlas: 9 }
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
} finally {
  await browser.close()
}
