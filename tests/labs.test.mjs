import { test } from 'node:test'
import assert from 'node:assert/strict'
import { balance, costs, encode, morse, receiver, slope, transit, travel } from '../src/labs/models.ts'

test('A granary conserves measures, rounds spoilage up and reserves seed first', () => {
  assert.deepEqual(balance(120, 20, 25, 20, 4), {
    lost: 24,
    available: 71,
    need: 80,
    remaining: -9,
    served: 17,
  })
  assert.equal(balance(131, 20, 25, 20, 4).remaining, -1)
  assert.equal(balance(132, 20, 25, 20, 4).remaining, 0)
  for (let start = 80; start <= 200; start++) {
    for (let percent = 0; percent <= 30; percent++) {
      const r = balance(start, percent, 45, 15, 6)
      assert.equal(r.available + r.lost + 45, start)
      assert.ok(r.served * 6 <= r.available && r.served <= 15)
    }
  }
})
test('Vertical fall, distance, percent grade and the 200 m survey use consistent units', () => {
  const route = slope(12, 50)
  assert.equal(route.cmPerKm, 24)
  assert.equal(route.percent, 0.024)
  assert.ok(Math.abs(route.segment - 4.8) < 1e-10)
  assert.deepEqual(slope(0, 5), { cmPerKm: 0, percent: 0, segment: 0 })
})
test('Routes allow ties, detours and complete isolation', () => {
  assert.deepEqual(
    travel([], 0).map((r) => r.days),
    [6, 9, 11],
  )
  assert.deepEqual(
    travel([], 3).map((r) => r.days),
    [9, 9, 11],
  )
  assert.deepEqual(travel([1], 6), [
    { i: 0, days: 9 },
    { i: 2, days: 11 },
  ])
  assert.deepEqual(travel([0, 1, 2], 0), [])
})
test('The first profitable copy must beat manual production strictly', () => {
  assert.deepEqual(costs(10, 20, 4, 0.5), { hand: 40, press: 25, first: 6 })
  assert.equal(costs(10, 40, 4, 0.5).first, 12)
  assert.equal(costs(10, 20, 3, 1).first, 11)
  assert.equal(costs(1, 20, 1, 1).first, null)
  assert.equal(costs(1, 20, 1, 2).first, null)
})
test('The telegraph counts symbol, letter and word gaps separately', () => {
  assert.equal(new Set(Object.values(morse)).size, 36)
  assert.equal(encode('S').units, 5)
  assert.equal(encode('EEE').units, 9)
  assert.equal(encode('E  E').units, 9)
  assert.equal(encode(' ').units, 0)
  assert.equal(encode('  sos ').pattern, '... --- ...')
  assert.equal(encode('SOS').units, 27)
  assert.deepEqual(encode('T E').ticks, [
    { start: 0, len: 3, char: 'T' },
    { start: 10, len: 1, char: 'E' },
  ])
})
test('Reordering never releases a later packet ahead of an earlier one', () => {
  const fast = transit(true, false)
  const ids = (ps) => ps.map((p) => p.id)
  assert.deepEqual(ids(receiver(3, fast).waiting), [2])
  assert.deepEqual(ids(receiver(5, fast).delivered), [1, 2])
  assert.deepEqual(ids(receiver(5, fast).waiting), [4])
  assert.deepEqual(ids(receiver(7, fast).delivered), [1, 2, 3, 4])
  assert.deepEqual(ids(receiver(9, transit(true, true)).waiting), [2, 3, 4])
  for (const parallel of [true, false])
    for (const retry of [true, false]) {
      const packets = transit(parallel, retry)
      for (let t = 0; t <= 10; t++) {
        const { delivered, waiting } = receiver(t, packets)
        assert.deepEqual(ids(delivered), [1, 2, 3, 4].slice(0, delivered.length))
        assert.equal(delivered.length + waiting.length, packets.filter((p) => p.arrival <= t).length)
        if (t === 10) assert.equal(delivered.length, 4)
      }
    }
})
