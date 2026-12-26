import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { eras, lessons, donate } from '../src/content/index.ts'
import { exhibits, archivePath } from '../src/content/archive.ts'
import { weeks, weekHref } from '../src/content/schedule.ts'
import { tracks, studyPath } from '../src/content/tracks.ts'

const site = 'https://dmoliveira.github.io/history-for-computer-science-and-engineering/'
const read = (file) => readFileSync(file, 'utf8')
const docs = ['.', 'docs'].flatMap((folder) =>
  readdirSync(folder)
    .filter((f) => f.endsWith('.md'))
    .map((f) => folder + '/' + f),
)

test('Reader and teacher links point to existing files, editions and course activities', () => {
  const routes = new Set([
    '',
    'licenses.txt',
    'epoch-offline.zip',
    'reading-list.md',
    ...['reader', 'workbook', 'evidence', 'atlas'].flatMap((key) => [key + '.html', key + '.pdf']),
    ...[
      '',
      'lessons',
      'plan',
      'timeline',
      'archive',
      'sources',
      'sources/saved',
      'labs',
      'library',
      'review',
      'media',
      'glossary',
      'community',
    ].map((page) => '#/' + page),
    ...eras.flatMap((e) => ['era', 'project', 'lab'].map((type) => '#/' + type + '/' + e.id)),
    ...lessons.flatMap((l) => ['#/lesson/' + l.id, '#/timeline/' + l.id, '#/sources/' + l.id]),
    ...lessons.flatMap((l) => ['reader.html#' + l.id, 'evidence.html#' + l.id]),
    ...weeks.map((w) => 'workbook.html#week-' + w.number),
    ...exhibits.map((e) => 'atlas.html#' + e.lesson),
    ...exhibits.map(archivePath),
    ...weeks.map(weekHref),
    ...tracks.flatMap((t) => ['#/plan/' + t.id, ...t.ids.map((id) => '#/' + studyPath(id, t.id))]),
  ])
  for (const file of docs) {
    // Both forms occur in the README. The nested banner and badges link through their images.
    for (const match of read(file).matchAll(/\]\(([^)\s]+)\)|(?:href|src)="([^"]+)"/g)) {
      const href = match[1] || match[2]
      if (href.startsWith(site)) {
        assert.ok(routes.has(href.slice(site.length)), file + ' → ' + href)
      } else if (!href.startsWith('https://')) {
        const [path] = href.split('#')
        if (path) assert.ok(existsSync(resolve(dirname(file), path)), file + ' → ' + href)
      }
    }
  }
})

test('GitHub funding and README badges use the same support link as the course', () => {
  assert.equal(new URL(donate).origin, 'https://buy.stripe.com')
  const urls = (file) =>
    [...read(file).matchAll(/https:\/\/buy\.stripe\.com\/[a-z0-9]+/gi)].map((m) => m[0])
  assert.deepEqual(urls('.github/FUNDING.yml'), [donate])
  assert.deepEqual(new Set(urls('README.md')), new Set([donate]))
})
