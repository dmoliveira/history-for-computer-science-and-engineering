import { writeFileSync } from 'node:fs'
import { archivePath, exhibits } from '../src/content/archive.ts'
import { eras, getLesson, ordinal, repo } from '../src/content/index.ts'
import { text, link, image, paper } from './paper.mjs'

// Each article is an independent worksheet. The screen edition lets students
// open a reading after making their own notes. Printing leaves working space.
const rights = [
  'Gift of C. T. Currelly, 1906 · CC0',
  'Purchase, Raymond and Beverly Sackler Gift, 1988 · CC0',
  'Gift of Dr. Jacob Hirsch · CC0',
  'Edward C. Moore Collection, Bequest of Edward C. Moore, 1891 · CC0',
  'Gift of John Wise · CC0',
  'Carquillat after Bonnefond for Didier, Petit et Cie · Bequest of William G. Jenkins, 1931 · CC0',
  'Dorothea Lange · 8b29516 (retouched) and ppmsca.03054 · No known restrictions',
  'NASA photograph · Educational use · Mission Control during the moonwalk',
]
function sheet(item, i) {
  const study = getLesson(item.lesson)
  const pair = item.images.length > 1
  const source = link(item.catalogue, item.source)
  const photos = item.images
    .map((photo) => image('public/archive/' + photo.file + '.webp', photo.alt))
    .join('')
  const questions = item.details
    .map((detail) => {
      const view = pair ? item.images[detail.image ?? 0].label + ' · ' : ''
      return '<li><strong>' + text(view + detail.name) + '.</strong> ' + text(detail.question) + '</li>'
    })
    .join('')
  const answers = item.details
    .map((detail) => '<p><strong>' + text(detail.name) + '.</strong> ' + text(detail.reading) + '</p>')
    .join('')
  return `<article class="source-sheet" id="${item.lesson}">
 <p class="over">Plate ${ordinal(i + 1)} · ${text(eras[i].title)} · Lesson ${ordinal(study.number)}</p>
 <h2>${text(item.title)}</h2>
 <p class="credit">${[item.where, item.date, item.medium].map(text).join(' · ')}</p>
 <figure>
 <div class="photographs${pair ? ' pair' : ''}">${photos}</div>
 <figcaption>${source}<br>${text(rights[i])}</figcaption>
 </figure>
 <h3>Look closely</h3><ol>${questions}</ol>
 <h3>Write a source note</h3><p>${text(item.task)}</p>
 <div class="rule"></div><div class="rule"></div><div class="rule"></div>
 <details><summary>Read the collection context and compare interpretations</summary>
 <p>${text(item.scope)}</p>${answers}</details>
 <p class="back">${link('#contents', 'Contents')} · ${link('./reader.html#' + item.lesson, study.title)} · ${link('./' + archivePath(item), 'Explore the photograph')}</p>
 </article>`
}

const extraStyle = `
.source-sheet figure{margin:1.1rem 0}
.photographs{display:flex;justify-content:center;gap:1.5%;background:#132f33;padding:1.1rem 0;border-radius:8px}
.photographs img{display:block;max-width:100%;height:auto;max-height:40rem;object-fit:contain}
.photographs.pair img{max-width:48%}
.source-sheet figcaption{font:460 .88rem/1.45 var(--sans);color:var(--muted);margin:.65rem 0}
.source-sheet figcaption a{font-weight:640}
@media screen and (max-width:510px){
.photographs.pair{flex-direction:column;gap:1rem}
.photographs.pair img{max-width:100%}
}
@media print{
.source-sheet figure{margin:3.3mm 0}
.photographs{background:white;padding:0;gap:2%}
.photographs img{width:100%;height:105mm;max-height:none}
.photographs.pair img:first-child{width:39%}
.photographs.pair img:last-child{width:59%;max-width:59%}
.source-sheet figcaption{font-size:8.5pt;line-height:1.3;margin-top:2.3mm}
.source-sheet h3{margin:4mm 0 1.7mm;font-size:14pt}
.source-sheet p:not(.credit,.over),.source-sheet li{font-size:10.9pt;line-height:1.4}
.source-sheet ol li{margin:1.3mm 0}
.source-sheet .rule{height:8mm}
}`
const html = paper({
  name: 'Visual archive',
  home: './#/archive',
  back: 'Interactive archive',
  heading: 'Visual archive · Picture sheets',
  description: `<p>Each sheet pairs a photograph with questions for a source notebook. Begin with what you can see. Which claims need measurements, testimony or the collection catalogue? Make your own record before opening the interpretations.</p>
 <p>Print any sheet for a class. The offline HTML edition, <strong>atlas.html</strong>, includes photographs and interpretation notes. Save it alongside <strong>reader.html</strong>. Collection links and the interactive magnifier use the web.</p>
 <p class="credit">${link(repo + '/blob/main/docs/archive.md', 'Photographic credits and rights')} · Dates refer to the objects or events shown. The cover is an illustration.</p>`,
  contents: exhibits
    .map((item, i) => link('#' + item.lesson, ordinal(i + 1) + ' · ' + item.title + ' · ' + item.date))
    .join(''),
  body: exhibits.map(sheet).join(''),
  extraStyle,
})
writeFileSync('dist/atlas.html', html)
