import { writeFileSync } from 'node:fs'
import { eras, inEra } from '../src/content/index.ts'
const h = (t) =>
  t.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Epoch • Printable course</title>
<style>
body{font:1.15rem/1.6 Georgia,serif;color:#1e333c;max-width:42rem;margin:3rem auto;padding:0 1rem}a{color:#91401d}h1,h2,h3{line-height:1.15;text-wrap:balance}h2{font-size:2rem}article,section{break-before:page;border-top:1px solid #aaa;margin-top:2rem}
summary{cursor:pointer;font-weight:bold}
@media print{body{margin:0;font-size:11pt}nav,a.back,details{display:none}.answer{display:block}article,section{border:0}ul a:after{content:" (" attr(href) ")";overflow-wrap:anywhere}li{break-inside:avoid}}
@media screen{.answer{display:none}}</style></head><body><header id="top"><a class="back" href="./">← Interactive course</a><h1>Epoch · World history</h1><p>Eight eras for computer science and engineering. Save this single HTML file for offline reading. Print to include the worked examples. Website progress stays separate.</p><nav><ol>${eras.map((e, i) => `<li><a href="#era-${i}">${h(e.title)}</a></li>`).join('')}</ol></nav></header>
${eras
  .map(
    (e, i) => `<section id="era-${i}"><h2>${i + 1}. ${h(e.title)}</h2><p>${h(e.intro)}</p><ol>${inEra(i)
      .map((l) => `<li><a href="#${l.id}">${h(l.title)}</a></li>`)
      .join(
        '',
      )}</ol><h3>Project · ${h(e.project)}</h3><p>${h(e.brief)}</p><ol>${e.tasks.map((s) => '<li>' + h(s) + '</li>').join('')}</ol></section>
${inEra(i)
  .map((l) => {
    const answers =
      '<p>' +
      h(l.sample) +
      '</p><p><strong>' +
      h(l.options[l.answer]) +
      '</strong> ' +
      h(l.reason) +
      '</p>'
    return `<article id="${l.id}"><a class="back" href="#era-${i}">↑ ${h(e.title)}</a><h2>${l.number}. ${h(l.title)}</h2><p>${h(l.place)} · ${h(l.date)} · ${l.level}</p><p><em>${h(l.lead)}</em></p>${l.story.map((s) => '<p>' + h(s) + '</p>').join('')}<h3>Engineering perspective</h3><p>${h(l.lens)}</p><h3>Try it</h3><p>${h(l.prompt)}</p><p>${h(l.question)}</p><ol type="A">${l.options.map((o) => '<li>' + h(o) + '</li>').join('')}</ol><details><summary>Compare answers</summary>${answers}</details><div class="answer">${answers}</div><h3>Further reading</h3><ul>${l.sources.map((r) => `<li><a href="${h(r.url)}">${h(r.name)}</a></li>`).join('')}</ul><a class="back" href="#top">Back to contents</a></article>`
  })
  .join('')}`,
  )
  .join('')}</body></html>`
writeFileSync('dist/reader.html', page)
