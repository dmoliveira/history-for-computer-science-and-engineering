import { writeFileSync } from 'node:fs'
import { eras, inEra, ordinal } from '../src/content/index.ts'
import { paper, text, link, image, citations, readings } from './paper.mjs'
import { terms } from '../src/content/schedule.ts'
import { caseReading, seminarStyle } from './seminar.mjs'

function lesson(l) {
  const week = terms[l.era][2 * l.index]
  const reason =
    '<p><strong>' +
    text(l.options[l.answer].replace(/[.!?]$/, '')) +
    '.</strong> ' +
    text(l.reason) +
    '</p>'
  const answers = '<p>' + text(l.sample) + '</p>' + reason
  const body = l.story
    .map((s, i) => {
      const heading = l.headings[i + 1]
      return (
        (heading ? '<h3>' + text(heading) + '</h3>' : '') +
        '<p>' +
        text(s) +
        citations(l, i + 1) +
        '</p>'
      )
    })
    .join('')
  const problem = l.workshop
  const practice = `<div class="problem">
 <h3>${text(problem.title)}</h3>
 <p>${text(problem.setup)}</p>
 <p class="question">${text(problem.task)}</p>
 <details><summary>See a hint</summary><p>${text(problem.hint)}</p></details>
 <details><summary>Show the solution</summary><p>${text(problem.solution)}</p></details>
 <p class="answer"><strong>Solution.</strong> ${text(problem.solution)}</p>
 </div>`
  return `<article class="chapter-reading" id="${l.id}"><p class="back">${link('#era-' + l.era, '↑ ' + eras[l.era].title)}</p>
 <div class="over">Lesson ${ordinal(l.number)} · ${l.level} · ${text(l.topic)}</div>
 <h2>${text(l.title)}</h2>
 <p class="credit">${text(l.place)} · ${text(l.date)}</p>
 <p class="links">${link('#case-' + l.id, 'Continue the case') + ' · ' + link('#practice-' + l.id, 'Practice and sources')} · ${link('./workbook.html#week-' + (l.era * 18 + 2 * l.index + 1), 'Weekly assignment')}</p>
 <p><em>${text(l.lead)}</em></p>
 ${body}
 <h3>Engineering perspective</h3><p>${text(l.lens)}</p>
 ${caseReading(week, true)}
 <div class="practice-sheet" id="practice-${l.id}">
 <div class="practice-label">Lesson ${ordinal(l.number)} · ${text(l.title)}</div>
 <p class="back">${link('#' + l.id, '↑ ' + l.title)}</p>
 <h3>Try it yourself</h3><p>${text(l.prompt)}</p>
 <p><strong>${text(l.question)}</strong></p>
 <ol type="A">${l.options.map((o) => '<li>' + text(o) + '</li>').join('')}</ol>
 <details><summary>Compare your answer</summary>${answers}</details>
 <div class="answer"><h3>Check your work</h3>${answers}</div>
 ${practice}
 <h3>Read the evidence</h3>${readings(l)}
 <p class="back">${link('#contents', 'Back to contents')} · ${link('./#/lesson/' + l.id, 'Interactive lesson')} · ${link('./workbook.html#week-' + (l.era * 18 + 2 * l.index + 1), 'Workbook')}</p>
 </div></article>`
}
function chapter(e, i) {
  const list = inEra(i)
  return `<section id="era-${i}">${image('public/art/era-' + (i + 1) + '.webp', e.alt)}
 <div class="over">Era ${ordinal(i + 1)} · ${text(e.span)}</div>
 <h2>${text(e.title)}</h2><p>${text(e.intro)}</p>
 <h3>Studies</h3><ol class="studies" start="${list[0].number}">${list.map((l) => '<li>' + link('#' + l.id, l.title) + '</li>').join('')}</ol>
 <h3>Project · ${text(e.project)}</h3><p>${text(e.brief)}</p><ol>${e.tasks.map((s) => '<li>' + text(s) + '</li>').join('')}</ol>
 <p class="links">${link('./workbook.html#week-' + (i * 18 + 17), 'Work through a project example')}</p>
 <p class="cue"><strong>Looking ahead.</strong> ${text(e.bridge)}</p></section>
 ${list.map(lesson).join('')}`
}
const html = paper({
  name: 'Course reader',
  heading: 'World history · Course reader',
  home: './#/',
  back: 'Interactive course',
  description: `<p>Study eight eras through 64 cases. Follow the numbers in each case to its sources. Read the history first. Try the exercises and knowledge check before looking at the worked answers. Each era ends with a project.</p>
 <p>For a longer route, pair this reader with the <a href="./workbook.html">weekly workbook</a>. The first five studies of each era form the core course. The last three explore more advanced problems.</p>
 <p>Save this page as <strong>reader.html</strong> for offline study. Print to include worked examples. The interactive website tracks progress separately. External readings need internet access.</p>`,
  contents: eras
    .map((e, i) => link('#era-' + i, ordinal(i + 1) + ' · ' + e.title + ' · ' + e.span))
    .join(''),
  body: eras.map(chapter).join(''),
  extraStyle: `
  .practice-label{display:none}
  .chapter-reading .links{margin-top:1rem}
  ${seminarStyle}
  .problem{margin-block:1.5rem}
  .question{font-weight:560}
  .practice-sheet{scroll-margin-top:1.5rem}
  @media print{
    .chapter-reading{font-size:10.2pt;line-height:1.26}
    .chapter-reading h3{font-size:14pt;margin:2.6mm 0 1.2mm}
    .chapter-reading p{margin:1.55mm 0}
    .chapter-reading h2{margin:1.8mm 0}
    .chapter-reading .credit{margin-block:1.4mm}
    .chapter-reading .practice-sheet{break-before:page;font-size:10pt;line-height:1.26}
    .practice-label{display:block;font:610 9pt/1.26 var(--sans);color:var(--rust)}
    .chapter-reading .practice-sheet h3{font-size:14pt;margin:3mm 0 1.2mm}
    .chapter-reading .practice-sheet p{margin:1.5mm 0}
    .practice-sheet .problem{margin:0}
    .practice-sheet .answer{padding-block:1mm}
    .practice-sheet .answer p{margin:1mm 0}
    .practice-sheet .sources li{margin:1.2mm 0}
    .practice-sheet .ref-note{margin-top:.25mm}
    @page{margin:12mm 14mm 13mm}
    @media (max-height: 280mm){
      .chapter-reading{font-size:10pt;line-height:1.24}
      .chapter-reading p{margin:1.55mm 0}
      .chapter-reading h3{margin-top:2.35mm}
    }
  }`,
})
writeFileSync('dist/reader.html', html)
