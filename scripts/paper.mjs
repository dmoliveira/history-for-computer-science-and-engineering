import { readFileSync } from 'node:fs'

export const text = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
export const link = (url, label) => '<a href="' + text(url) + '">' + text(label) + '</a>'
const refId = (lesson, i) => 'ref-' + lesson.id + '-' + (i + 1)

export function citations(lesson, paragraph) {
  return lesson.sources
    .map((r, i) =>
      r.supports?.includes(paragraph)
        ? '<sup><a href="#' +
          refId(lesson, i) +
          '" aria-label="Source ' +
          (i + 1) +
          ' · ' +
          text(r.name) +
          '">[' +
          (i + 1) +
          ']</a></sup>'
        : '',
    )
    .join('')
}

export function readings(lesson) {
  return (
    '<ol class="sources">' +
    lesson.sources
      .map(
        (r, i) =>
          '<li id="' +
          refId(lesson, i) +
          '"><strong>' +
          text(r.kind) +
          '</strong> · ' +
          link(r.url, r.name) +
          '<span class="ref-note">' +
          text(r.note) +
          '</span></li>',
      )
      .join('') +
    '</ol>'
  )
}

export const image = (path, alt, kind = 'webp') =>
  '<img alt="' +
  text(alt) +
  '" src="data:image/' +
  kind +
  ';base64,' +
  readFileSync(path).toString('base64') +
  '">'
const packages = ['source-serif-4', 'dm-sans']
const font = (family, style = 'normal') => {
  const url =
    'node_modules/@fontsource-variable/' +
    family +
    '/files/' +
    family +
    '-latin-standard-' +
    style +
    '.woff2'
  return (
    '@font-face{font-family:' +
    family +
    ';font-weight:200 900;font-style:' +
    style +
    ';src:url(data:font/woff2;base64,' +
    readFileSync(url).toString('base64') +
    ') format("woff2")}'
  )
}
const licences = packages
  .map((family) => readFileSync('node_modules/@fontsource-variable/' + family + '/LICENSE', 'utf8'))
  .join('\n')
const styles = `
${font('source-serif-4')}${font('source-serif-4', 'italic')}${font('dm-sans')}
*{box-sizing:border-box}
:root{--ink:#1d3438;--rust:#983b1c;--muted:#4f6161;--rule:#d2cbbb;--sans:dm-sans,system-ui,sans-serif}
body{max-width:44rem;margin:2rem auto 7rem;padding:0 1.3rem;background:#faf9f4;color:var(--ink);font:400 1.16rem/1.6 source-serif-4,Georgia,serif;font-optical-sizing:auto}
body,ul,ol{overflow-wrap:anywhere}
a,summary{color:var(--rust);text-underline-offset:3px}
a:focus,summary:focus{outline:3px solid #008477;outline-offset:3px}
h1,h2,h3{font-weight:595;line-height:1.13;letter-spacing:-.035em;text-wrap:balance}
h1{font-size:clamp(2.1rem,6vw,3rem);margin:.4em 0}
h2{font-size:clamp(1.9rem,5vw,2.5rem);margin:.42em 0}
h3{font-size:1.45rem;margin:1.25em 0 .4em}
article,section{padding:2.5rem 0 0;border-top:1px solid var(--rule);margin:2.5rem 0;scroll-margin-top:10px}
header img,section img{width:100%;height:auto;display:block;border-radius:10px;margin:1.35rem auto}
section img{max-height:14rem;object-fit:cover}
.links,.back,.over,.publication,.credit{font:590 .9rem/1.5 var(--sans)}
.over,.credit{color:var(--rust)}
.over{font-size:.79rem;letter-spacing:.09em;text-transform:uppercase}
summary{cursor:pointer;font:660 .98rem/1.5 var(--sans)}
header nav{display:grid;gap:5px;margin-top:1rem}
nav a{display:block;background:#f1ecdf;padding:.65rem .85rem;color:var(--ink);border-radius:7px;font:550 1rem/1.45 var(--sans);text-decoration:none}
nav a:hover{background:#ebe2d2;color:var(--rust)}
li{margin:.3rem 0}
ul,ol{padding-inline-start:1.5em}
details,.cue,.answer{border-left:3px solid #bf704e;padding:.86rem 1.1rem;background:#f4eee1}
.publication{display:flex;justify-content:space-between;flex-wrap:wrap;gap:14px}
.publication a{display:inline-flex;align-items:center}
.credit{color:var(--muted)}
sup{font:650 .68em/0 var(--sans);margin-left:.23em}
.ref-note{display:block}
.sources{font:450 1rem/1.5 var(--sans)}
.sources li{margin-bottom:1em;scroll-margin-top:1.5rem}
.sources li::marker,.sources strong{color:#1b6458}
.sources li::marker{font-weight:680}
@media screen{
  .answer,.key,.rule{display:none}
  .sources li:target{background:#f4eee1;outline:5px solid #f4eee1}
  .ref-note{margin-top:.25em}
}
@media print{
  @page{margin:15mm 16mm 16mm;
    @bottom-left{content:'Epoch   /   BOOK_LABEL';font:600 8pt dm-sans,sans-serif;color:#536263}
    @bottom-right{content:counter(page) '  /  ' counter(pages);font:600 8pt dm-sans,sans-serif;color:#536263}
  }
  body{margin:0;padding:0;max-width:none;background:white;font-size:10.3pt;line-height:1.29}
  h1{font-size:26pt;margin:.6em 0 .5em}h2{font-size:20pt;margin:3mm 0}h3{font-size:13pt;margin:3.4mm 0 1.5mm}
  article,section{break-before:page;border:0;margin:0;padding:0}
  p{margin:2.35mm 0}ul,ol{margin:1.4mm 0}
  li{margin:.85mm 0}
  article ol li{margin:.35mm 0}
  header img{max-height:63mm;object-fit:cover;margin:0 0 6mm}
  section img{height:52mm;object-fit:cover;margin:0 0 5mm}
  .over{letter-spacing:.08em;font:670 8.4pt var(--sans);text-transform:uppercase}
  .credit{font-size:9pt}
  .back,details,.links,.publication{display:none}
  a{color:inherit;text-decoration:none}
  header p,section p,section li{font-size:11pt;line-height:1.44}
  nav{margin-block:4mm;gap:1mm!important}
  nav a{padding:2mm 0;border-bottom:1px solid var(--rule);border-radius:0;font-size:10.7pt;background:white}
  section ol.studies{columns:2;column-gap:11mm}
  .studies li{break-inside:avoid;margin:1.5mm 0}
  .cue,.answer{padding:1.4mm 3.4mm;border-left-width:2px;background:transparent}
  .answer{margin-top:3mm}.answer p{margin:1.4mm 0}.answer h3{margin-top:0}
  .rule{height:7.2mm;border-bottom:1px solid #bfbab0}
  ol.sources{font:425 8.6pt/1.23 var(--sans);color:#344b4e}
  ol.sources li{font:inherit;margin:1.6mm 0}
  .ref-note{margin-top:.5mm}
  ol.sources a:after{content:" (" attr(href) ")";color:#506465;overflow-wrap:anywhere}
  /* Leave room for every printed URL and prompt on a single sheet. */
  article:has(.sources li:nth-child(3)){
    p{margin:1.75mm 0}
    h2{margin:2mm 0}
    h3{margin:2mm 0 1mm}
    .answer{margin-top:2mm;padding-block:1mm}
    .answer h3{margin-top:0}
    .answer p{margin:1mm 0}
    ol.sources li{margin:1mm 0}
    .ref-note{margin-top:0}
  }
  .key{margin-top:5mm}
  .worksheet p{margin:2.6mm 0;line-height:1.32}
  .worksheet h3{margin:3mm 0 1.5mm;font-size:14pt}
  .worksheet h2{font-size:22pt}
  section.worksheet{min-height:0}
}
`
export function paper({ name, home, back, heading, description, contents, body, extraStyle = '' }) {
  const cover = image(
    'public/banner.jpg',
    'Epoch. World history for students of computer science and engineering.',
    'jpeg',
  )
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
 <title>Epoch · ${text(name)}</title><style>${styles.replace('BOOK_LABEL', name)}${extraStyle}</style></head><body>
 <header id="contents"><div class="publication">${link(home, '← ' + back)}<!-- PDF_DOWNLOAD --></div>
 ${cover}<h1>${text(heading)}</h1>${description}
 <nav aria-label="Contents">${contents}</nav>
 <p class="credit">Epoch · dmoliveira · MIT licence. The illustrations are artistic interpretations. Source material remains with its creators.</p></header>
 <main>${body}</main><script type="text/plain" id="font-licences">${licences}</script>
 </body></html>`
}
