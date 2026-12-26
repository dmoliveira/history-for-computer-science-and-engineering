// Opt-in only. A web server can block software while still serving students.
// Keep the automated build deterministic and do editorial checks separately.
import { setTimeout as pause } from 'node:timers/promises'
import { lessons, repo } from '../src/content/index.ts'
import { findWorks } from '../src/content/references.ts'

const reviewTitle =
  /access denied|not found|captcha|checking your browser|^just a moment|verify (you|that)|robot check|page unavailable|security check|attention required|^error\b/i

export async function inspect(url, request = fetch) {
  const { hash, origin, pathname } = new URL(url)
  let response
  try {
    response = await request(url, {
      signal: AbortSignal.timeout(18000),
      headers: { 'user-agent': 'EpochReadingList/1.0 (+' + repo + ')' },
    })
    const { status, redirected } = response
    const target = response.url || url
    const result = (state, note) => ({ state, status, target, note })
    if (status === 404 || status === 410) return result('broken', 'Missing or withdrawn')
    if (status !== 200) return result('review', 'Check access in an ordinary browser')
    if (redirected && new URL(target).origin !== origin)
      return result('review', 'Changed origin, confirm the destination')
    const type = response.headers.get('content-type') || ''
    if (/pdf/i.test(type)) return result('ok', 'PDF response, check pages by hand')
    if (/\.pdf$/i.test(pathname) || /^#page=/i.test(hash))
      return result('review', 'Expected a PDF but received ' + (type || 'no content type'))
    if (!/html/i.test(type) || !response.body) return result('review', 'Unexpected content type ' + type)
    // Stop once a title and any required named fragment have been found.
    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    let html = ''
    let title
    let found = !hash
    try {
      while (html.length < 512000) {
        const { value, done } = await reader.read()
        if (done) break
        html += decoder.decode(value, { stream: true })
        title ||= html
          .match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]
          .replace(/\s+/g, ' ')
          .trim()
        if (!found)
          found = [...html.matchAll(/\b(?:id|name)\s*=\s*["']([^"']+)["']/gi)].some(
            (m) => m[1] === decodeURIComponent(hash.slice(1)),
          )
        if (title && found) break
      }
    } finally {
      reader.releaseLock()
    }
    if (!title || reviewTitle.test(title)) return result('review', title || 'No readable HTML title')
    if (!found) return result('review', 'Check fragment ' + hash + ' in the rendered page')
    return result('ok', title)
  } catch (error) {
    return { state: 'review', status: 0, target: url, note: error.cause?.code || error.message }
  } finally {
    await response?.body?.cancel().catch(() => {})
  }
}

async function audit() {
  const args = process.argv.slice(2)
  const json = args.includes('--json')
  const only = args.filter((arg) => arg !== '--json')
  if (only.some((id) => !lessons.some((l) => l.id === id))) throw Error('Use lesson IDs or --json')
  const works = findWorks(lessons, only.length ? { only } : {})
  const groups = new Map()
  for (const work of works) {
    const host = new URL(work.url).hostname
    if (!groups.has(host)) groups.set(host, [])
    groups.get(host).push(work)
  }
  // Each worker owns a different host. Limit requests per site, including
  // multi-lesson collections, and never use student data or credentials.
  const queue = [...groups.values()].sort((a, b) => b.length - a.length)
  const reports = []
  async function worker() {
    let group
    while ((group = queue.shift())) {
      for (const [i, work] of group.entries()) {
        if (i) await pause(750)
        const result = await inspect(work.url)
        const ids = work.uses.map(({ lesson }) => lesson.id)
        const row = { lessons: ids, url: work.url, name: work.name, ...result }
        reports.push(row)
        if (!json) {
          console.log(result.state.toUpperCase(), result.status || '—', ids.join(', '), '·', work.name)
          if (result.state !== 'ok') {
            console.log(' ', work.url)
            if (result.target.split('#')[0] !== work.url.split('#')[0]) console.log(' →', result.target)
            console.log(' ', result.note)
          }
        }
      }
    }
  }
  await Promise.all(Array.from({ length: 5 }, worker))
  const count = (state) => reports.filter((r) => r.state === state).length
  if (json)
    console.log(
      JSON.stringify(
        reports.sort((a, b) => a.url.localeCompare(b.url)),
        null,
        2,
      ),
    )
  else
    console.log(
      count('ok') +
        ' responded · ' +
        count('review') +
        ' to check manually · ' +
        count('broken') +
        ' missing',
    )
  if (count('broken')) process.exitCode = 1
}

if (import.meta.main) await audit()
