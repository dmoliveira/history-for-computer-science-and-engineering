import { test } from 'node:test'
import assert from 'node:assert/strict'
import { inspect } from '../scripts/audit-sources.mjs'

const sample = 'https://example.org/book'
const html = '<html><title>The Book</title><a name="note">Note</a></html>'
const reply =
  (body = html, status = 200, type = 'text/html') =>
  async () =>
    new Response(body, { status, headers: { 'Content-Type': type } })

test('Only missing resources fail the optional network audit', async () => {
  for (const status of [404, 410])
    assert.equal((await inspect(sample, reply('', status))).state, 'broken')
  for (const status of [401, 403, 429, 503])
    assert.equal((await inspect(sample, reply('', status))).state, 'review')
  const failed = async () => {
    throw new Error('Test timeout')
  }
  assert.equal((await inspect(sample, failed)).state, 'review')
  for (const body of [
    '<title>Access denied</title>',
    '<title>Just a moment…</title>',
    '<body>Loading…</body>',
  ])
    assert.equal((await inspect(sample, reply(body))).state, 'review')
})

test('The audit recognises fragment targets, flags an HTML substitution for a PDF and reports redirects', async () => {
  assert.equal((await inspect(sample + '#note', reply())).state, 'ok')
  assert.equal((await inspect(sample + '#missing', reply())).state, 'review')
  assert.equal((await inspect(sample + '#page=4', reply())).state, 'review')
  assert.equal((await inspect(sample + '.pdf', reply())).state, 'review')
  assert.equal((await inspect(sample + '.PDF?view=1', reply())).state, 'review')
  assert.equal((await inspect(sample + '#page=4', reply('%PDF', 200, 'application/pdf'))).state, 'ok')
  const moved = async () =>
    Object.defineProperties(await reply()(), {
      redirected: { value: true },
      url: { value: 'https://other.example.org/' },
    })
  assert.equal((await inspect(sample, moved)).state, 'review')
})
