// Typeset the project header with the course's own artwork, icon and local fonts.
import { readFileSync } from 'node:fs'
import { chromium } from 'playwright'

const data = (file, type = 'font/woff2') =>
  'data:' + type + ';base64,' + readFileSync(file).toString('base64')
const font = (family, style = 'normal') =>
  data(
    'node_modules/@fontsource-variable/' +
      family +
      '/files/' +
      family +
      '-latin-standard-' +
      style +
      '.woff2',
  )
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1800, height: 630 } })
  await page.setContent(`<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
    @font-face{font-family:SerifTitle;font-weight:200 900;src:url("${font('source-serif-4')}")}
    @font-face{font-family:SerifTitle;font-weight:200 900;font-style:italic;src:url("${font('source-serif-4', 'italic')}")}
    @font-face{font-family:SansTitle;font-weight:100 900;src:url("${font('dm-sans')}")}
    *{box-sizing:border-box}
    body{margin:0;color:#183037;height:630px;display:flex;align-items:center;background:
    linear-gradient(90deg,#fcf5e8f5 0%,#faf2e4f0 23%,#faf2e4e9 34%,#fcf4e8e4 43%,#fcf5e84a 55%,transparent 62%),
    url("${data('public/art/aqueduct.webp', 'image/webp')}") center center/cover}
    main{margin-left:106px;margin-bottom:2px}
    header{display:flex;align-items:center;gap:19px;margin-left:-7px}
    img{width:128px;height:128px;margin-top:3px}
    h1{margin:0;font:610 162px/1.1 SerifTitle;letter-spacing:-.068em;font-variation-settings:'opsz' 54}
    p{margin:23px 0 46px;font:510 54px/1.13 SerifTitle;font-variation-settings:'opsz' 48;letter-spacing:-.032em}
    em{font-weight:550;color:#a53d1c}
    footer{display:flex;align-items:center;gap:21px;font:730 21px/1.45 SansTitle;color:#9b3d1b;text-transform:uppercase;letter-spacing:.11em}
    b{display:block;border-radius:50%;background:#ae532e;width:7px;height:7px}
  </style></head><body><main>
    <header><img src="${data('public/mark.svg', 'image/svg+xml')}" alt=""><h1>Epoch</h1></header>
    <p>World history for students of<br><em>computer science &amp; engineering.</em></p>
    <footer>8 eras <b></b>64 lessons <b></b>8 interactive labs</footer>
  </main></body></html>`)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: 'public/banner.jpg', quality: 94 })
} finally {
  await browser.close()
}
