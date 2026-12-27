import { seminars, sourceFor } from '../src/content/seminars.ts'
import { link, text } from './paper.mjs'

export function caseReading(w, inReader = false) {
  const { title, sections } = seminars[w.key]
  const id = inReader ? 'case-' + w.lesson.id : 'case-' + w.number
  const titleTag = inReader ? 'h3' : 'h2'
  const sectionTag = inReader ? 'h4' : 'h3'
  const heading = inReader
    ? 'Lesson ' + w.lesson.number + ' · ' + w.title
    : 'Week ' + w.number + ' · ' + w.title
  const sources = (section) =>
    section.sources
      .map((citation) => {
        const { lesson, number, reading } = sourceFor(citation)
        const location = (inReader ? '' : './reader.html') + '#ref-' + lesson.id + '-' + number
        return (
          link(reading.url, reading.name) +
          ' ' +
          link(location, '〔' + lesson.number + '.' + number + '〕')
        )
      })
      .join(' · ')
  const body = sections
    .map(
      (s) => `<${sectionTag}>${text(s.title)}</${sectionTag}>
    ${s.paragraphs.map((p) => '<p>' + text(p) + '</p>').join('')}
    <p class="case-citations">${sources(s)}</p>`,
    )
    .join('')
  const next = (inReader ? './workbook.html' : '') + '#exercise-' + w.number
  return `<div class="case-sheet" id="${id}">
    <div class="over">${text(heading)}</div>
    <${titleTag} class="case-title">${text(title)}</${titleTag}>${body}
    <p class="links">${link(next, 'Work with the evidence')} · ${link(inReader ? '#practice-' + w.lesson.id : '#week-' + w.number, inReader ? 'Lesson practice' : 'Weekly assignment')}</p>
  </div>`
}

export function evidenceStudy(w) {
  const { exercise: e } = seminars[w.key]
  const options = e.choices.map(([label]) => '<li>' + text(label) + '</li>').join('')
  const explanation = e.choices
    .map(([, reason], i) => `<p><strong>${String.fromCharCode(65 + i)}.</strong> ${text(reason)}</p>`)
    .join('')
  const correct = String.fromCharCode(65 + e.answer)
  return `<div class="exercise-sheet" id="exercise-${w.number}">
    <div class="over">Week ${w.number} · Evidence exercise</div>
    <h2>${text(e.title)}</h2>
    <table aria-label="${text(e.title)}"><tbody>${e.rows.map(([label, item]) => `<tr><th scope="row">${text(label)}</th><td>${text(item)}</td></tr>`).join('')}</tbody></table>
    <h3>${text(e.question)}</h3><ol type="A">${options}</ol>
    <h3>Write your argument</h3><p>${text(e.task)}</p>
    ${'<div class="rule"></div>'.repeat(6)}
    <details><summary>Check the evidence</summary><p><strong>Answer ${correct}</strong></p>${explanation}</details>
    <details><summary>Compare with a worked example</summary><p>${text(e.example)}</p></details>
    <div class="key">
      <h3>Answer ${correct}</h3>${explanation}
      <h3>Worked example</h3><p>${text(e.example)}</p>
    </div>
    <p class="back">${link('#case-' + w.number, '↑ Return to the reading')} · ${link('./#/week/' + w.number, 'Interactive exercise')}</p>
  </div>`
}

export const seminarStyle = `
.case-sheet,.exercise-sheet{scroll-margin-top:1.5rem;margin-top:2rem;border-top:1px solid var(--rule);padding-top:2rem}
.case-sheet .case-title,.case-sheet h4{font-weight:595;line-height:1.13;letter-spacing:-.035em;text-wrap:balance}
.case-sheet .case-title{font-size:clamp(1.9rem,5vw,2.5rem);margin:.42em 0}
.case-sheet h4{font-size:1.45rem;margin:1.25em 0 .4em}
.case-sheet .case-citations{font:520 .9rem/1.45 var(--sans);border-left:2px solid var(--rule);padding-left:.85rem}
.exercise-sheet table{width:100%;border-collapse:collapse;text-align:left;font:470 1rem/1.55 var(--sans)}
.exercise-sheet th,.exercise-sheet td{vertical-align:top;padding:.65rem;border:1px solid var(--rule)}
.exercise-sheet th{min-width:26%;color:#176251}
@media screen and (max-width:520px){
  .exercise-sheet td,.exercise-sheet th{display:block}
  .exercise-sheet th{border-bottom:0;padding-bottom:0}
  .exercise-sheet td{border-top:0}
}
@media print{
  .case-sheet,.exercise-sheet{break-before:page;margin:0;padding:0;border:0;font-size:11pt;line-height:1.34}
  .case-sheet .case-title,.exercise-sheet h2{font-size:20pt;margin:3mm 0}
  .case-sheet h3,.case-sheet h4,.exercise-sheet h3{font-size:14pt;margin:3.4mm 0 1.5mm}
  .case-sheet p,.exercise-sheet p,.exercise-sheet li{font:inherit;margin:2.3mm 0}
  .case-sheet .case-citations{font:520 9.1pt/1.3 var(--sans);margin:2mm 0;padding-left:3mm}
  .exercise-sheet table{font:450 10.1pt/1.3 var(--sans)}
  .exercise-sheet th,.exercise-sheet td{padding:1.9mm 2.3mm}
  .exercise-sheet ol{margin:2mm 0}
  .exercise-sheet li{margin:1mm 0}
  .exercise-sheet .key{padding:2mm 3mm;background:#f7f4eb;margin-top:4mm}
  .exercise-sheet .key h3{font:650 11pt/1.28 var(--sans);margin:1mm 0;color:#176251}
  .exercise-sheet .key p{font-size:10pt;line-height:1.28;margin:1.4mm 0}
  .exercise-sheet .rule{height:6.8mm}
}
`
