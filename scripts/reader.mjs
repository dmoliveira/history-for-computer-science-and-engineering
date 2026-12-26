import { writeFileSync } from 'node:fs'
import { eras, inEra, ordinal } from '../src/content/index.ts'
import { paper, text, link, image } from './paper.mjs'

function lesson(l) {
  const reason =
    '<p><strong>' +
    text(l.options[l.answer].replace(/[.!?]$/, '')) +
    '.</strong> ' +
    text(l.reason) +
    '</p>'
  const answers = '<p>' + text(l.sample) + '</p>' + reason
  const readings = l.sources.map((r) => '<li>' + link(r.url, r.name) + '</li>').join('')
  return `<article id="${l.id}"><p class="back">${link('#era-' + l.era, '↑ ' + eras[l.era].title)}</p>
 <div class="over">Lesson ${ordinal(l.number)} · ${l.level} · ${text(l.topic)}</div>
 <h2>${text(l.title)}</h2>
 <p class="credit">${text(l.place)} · ${text(l.date)}</p>
 <p><em>${text(l.lead)}</em></p>
 ${l.story.map((s) => '<p>' + text(s) + '</p>').join('')}
 <h3>Engineering perspective</h3><p>${text(l.lens)}</p>
 <h3>Try it yourself</h3><p>${text(l.prompt)}</p>
 <p><strong>${text(l.question)}</strong></p>
 <ol type="A">${l.options.map((o) => '<li>' + text(o) + '</li>').join('')}</ol>
 <details><summary>Compare your answer</summary>${answers}</details>
 <div class="answer"><h3>Check your work</h3>${answers}</div>
 <h3>Further reading</h3><ul class="sources">${readings}</ul>
 <p class="back">${link('#contents', 'Back to contents')} · ${link('./#/lesson/' + l.id, 'Online lesson')} · ${link('./workbook.html#week-' + (l.era * 18 + 2 * l.index + 1), 'Workbook')}</p>
 </article>`
}
function chapter(e, i) {
  const list = inEra(i)
  return `<section id="era-${i}">${image('public/art/era-' + (i + 1) + '.webp', e.alt)}
 <div class="over">Era ${ordinal(i + 1)} · ${text(e.span)}</div>
 <h2>${text(e.title)}</h2><p>${text(e.intro)}</p>
 <h3>Studies</h3><ol class="studies" start="${list[0].number}">${list.map((l) => '<li>' + link('#' + l.id, l.title) + '</li>').join('')}</ol>
 <h3>Project · ${text(e.project)}</h3><p>${text(e.brief)}</p><ol>${e.tasks.map((s) => '<li>' + text(s) + '</li>').join('')}</ol>
 <p class="cue"><strong>Looking ahead.</strong> ${text(e.bridge)}</p></section>
 ${list.map(lesson).join('')}`
}
const html = paper({
  name: 'Course reader',
  heading: 'World history · Course reader',
  home: './',
  back: 'Interactive course',
  description: `<p>Study eight eras through 64 cases. Begin by looking closely at the evidence. Make a prediction, explain your reasoning and try the exercise before reading the worked answer. Each era ends with a project.</p>
 <p>For a longer route, pair this reader with the <a href="./workbook.html">weekly workbook</a>. The first five studies of each era form the core course. The last three explore more advanced problems.</p>
 <p>Save this page as <strong>reader.html</strong> for offline study. Print to include worked examples. The interactive website tracks progress separately. External readings require an internet connection.</p>`,
  contents: eras
    .map((e, i) => link('#era-' + i, ordinal(i + 1) + ' · ' + e.title + ' · ' + e.span))
    .join(''),
  body: eras.map(chapter).join(''),
})
writeFileSync('dist/reader.html', html)
