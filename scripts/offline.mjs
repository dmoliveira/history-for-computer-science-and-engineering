// A classic script runs when a student opens a local file. An ES module graph
// would require an HTTP server in browsers that isolate file origins.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { strToU8, zipSync } from 'fflate'
import react from '@vitejs/plugin-react'
import { build } from 'vite'
import { films, repo } from '../src/content/index.ts'

const home = new URL(
  process.env.EPOCH_PRINT_URL ||
    'https://dmoliveira.github.io/history-for-computer-science-and-engineering/',
)
if (
  home.protocol !== 'https:' ||
  !home.href.endsWith('/') ||
  home.username ||
  home.password ||
  home.search ||
  home.hash
)
  throw Error('Expected the HTTPS course root ending in /')

// Build from the same React entry point as the hosted course. Keep the fonts in
// the stylesheet so that no cross-origin file request is needed.
const bundles = await build({
  configFile: false,
  publicDir: false,
  plugins: [react()],
  base: './',
  mode: 'offline',
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    write: false,
    cssCodeSplit: false,
    lib: {
      entry: resolve('src/main.tsx'),
      name: 'Epoch',
      formats: ['iife'],
      fileName: () => 'course.js',
      cssFileName: 'course',
    },
  },
})

const entries = {}
function add(file, data) {
  const name = 'Epoch/' + file
  if (entries[name] || !/^[A-Za-z0-9_. -]+(\/[A-Za-z0-9_. -]+)?$/.test(file) || file.includes('..'))
    throw Error('Unexpected offline filename ' + file)
  const bytes = typeof data === 'string' ? strToU8(data) : data
  // Already compressed media gain very little from another deflate pass.
  entries[name] = /\.(mp3|mp4|jpg|webp)$/.test(file) ? [bytes, { level: 0 }] : bytes
}
for (const { output } of [bundles].flat()) {
  for (const part of output) {
    if (part.type === 'chunk' && (part.imports.length || part.dynamicImports.length))
      throw Error('The offline app must not depend on separate JavaScript modules')
    add(part.fileName, part.type === 'chunk' ? part.code : part.source)
  }
}
for (const file of ['course.js', 'course.css']) {
  if (!entries['Epoch/' + file]) throw Error('Missing ' + file)
}

// Local WebVTT requests can be blocked under file://. Bundle exactly the
// captions served on the web and let each browser render its native track.
const captions = films
  .map(({ id }) => {
    const data = readFileSync('dist/media/' + id + '.vtt').toString('base64')
    return '<script type="text/plain" id="captions-' + id + '">' + data + '</script>'
  })
  .join('\n')
const page = readFileSync('index.html', 'utf8')
  .replace('<html lang="en">', '<html lang="en" data-course-home="' + home.href + '">')
  .replace('</head>', '<link rel="stylesheet" href="./course.css"></head>')
  .replace(
    '<script type="module" src="/src/main.tsx"></script>',
    captions + '\n<script src="./course.js"></script>',
  )
if (
  !page.includes('data-course-home=') ||
  !page.includes('src="./course.js"') ||
  page.includes('/src/main.tsx')
)
  throw Error('Offline entry point missing')
add('index.html', page)
for (const folder of ['art', 'archive', 'labs', 'media']) {
  for (const name of readdirSync('dist/' + folder).sort()) {
    if (!/^[a-z0-9-]+\.(webp|jpg|mp3|mp4|vtt)$/.test(name)) continue
    const file = folder + '/' + name
    add(file, readFileSync('dist/' + file))
  }
}
for (const file of ['licenses.txt', 'mark.svg', 'banner.jpg', 'reading-list.md'])
  add(file, readFileSync('dist/' + file))
for (const name of ['reader', 'workbook', 'evidence', 'atlas']) {
  const html = readFileSync('dist/' + name + '.html', 'utf8').replaceAll(
    'href="./#/',
    'href="./index.html#/',
  )
  add(name + '.html', html)
  add(name + '.pdf', readFileSync('dist/' + name + '.pdf'))
}
add('LICENSE.txt', readFileSync('LICENSE'))
for (const title of ['archive', 'credits', 'illustrations', 'teaching', 'sources']) {
  const guide = readFileSync('docs/' + title + '.md', 'utf8')
    .replaceAll('](../public/', '](../')
    .replaceAll('](../LICENSE)', '](../LICENSE.txt)')
    .replaceAll('](../src/', '](' + repo + '/blob/main/src/')
    .replaceAll('](../scripts/', '](' + repo + '/blob/main/scripts/')
    .replaceAll('](../package-lock.json)', '](' + repo + '/blob/main/package-lock.json)')
    .replaceAll('](https://dmoliveira.github.io/history-for-computer-science-and-engineering/', '](../')
    .replaceAll('](../#/', '](../index.html#/')
    .replaceAll('](../)', '](../index.html)')
  add('guides/' + title + '.md', guide)
}
add(
  'START HERE.txt',
  [
    'EPOCH  ·  World history for computer science and engineering',
    '',
    'Extract the complete Epoch folder. Open index.html in a desktop browser.',
    'Keep all the files together. No installation or server is required.',
    '',
    'Choose Start learning for the first study or Study plan for the weekly workbook.',
    'All lessons, labs, maps, collection photos, recordings and films are included.',
    'For a script-free edition, open reader.html, workbook.html, evidence.html or atlas.html.',
    'Use the worked notes in evidence.html to revise a first draft of a source note.',
    'Each also has a printable PDF. The guides folder includes the teaching plan and credits.',
    '',
    'The online and offline editions keep separate progress records. Some browsers',
    'limit saving for local files. Export a backup in My learning after each session.',
    'Use Import backup to carry that record to another copy. Store the file privately.',
    '',
    'Open reading-list.md for the full list of sources with questions for each lesson.',
    'See guides/sources.md for a worked correction and how to check a claim.',
    '',
    'Original sources, discussions and contributions need a connection. Copy link',
    'uses the public course address so you can share a lesson without sharing a file path.',
    home.href,
    '',
    '© 2026 dmoliveira. See LICENSE.txt, licenses.txt and the guides for credits.',
  ].join('\n'),
)
const zip = zipSync(entries, { level: 5 })
writeFileSync('dist/epoch-offline.zip', zip)
console.log(
  'Offline course · ' +
    Object.keys(entries).length +
    ' files · ' +
    (zip.length / 1e6).toFixed(1) +
    ' MB',
)
