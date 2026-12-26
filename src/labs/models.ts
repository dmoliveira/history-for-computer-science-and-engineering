export function balance(start: number, loss: number, reserve: number, families: number, ration: number) {
  const lost = Math.ceil((start * loss) / 100)
  const available = Math.max(0, start - lost - reserve)
  const need = families * ration
  const remaining = start - lost - reserve - need
  return { lost, available, need, remaining, served: Math.min(families, Math.floor(available / ration)) }
}
export function slope(fall: number, distance: number) {
  const cmPerKm = (fall * 100) / distance
  return { cmPerKm, segment: cmPerKm * 0.2, percent: fall / (distance * 10) }
}
export function costs(copies: number, setup: number, hand: number, press: number) {
  return {
    hand: copies * hand,
    press: setup + copies * press,
    first: hand > press ? Math.floor(setup / (hand - press)) + 1 : null,
  }
}
export const paths = [
  { name: 'North ridge', via: 'Pass', legs: [4, 5] },
  { name: 'Central crossing', via: 'Well', legs: [3, 3] },
  { name: 'South road', via: 'Oasis', legs: [6, 5] },
]
export function travel(closed: number[], wait: number) {
  const open = paths
    .map((path, i) => ({ i, days: path.legs[0] + path.legs[1] + (i === 1 ? wait : 0) }))
    .filter((row) => !closed.includes(row.i))
  return open.sort((a, b) => a.days - b.days || a.i - b.i)
}
export const morse: Record<string, string> = Object.fromEntries(
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    .split('')
    .map((key, i) => [
      key,
      [
        '.-',
        '-...',
        '-.-.',
        '-..',
        '.',
        '..-.',
        '--.',
        '....',
        '..',
        '.---',
        '-.-',
        '.-..',
        '--',
        '-.',
        '---',
        '.--.',
        '--.-',
        '.-.',
        '...',
        '-',
        '..-',
        '...-',
        '.--',
        '-..-',
        '-.--',
        '--..',
        '-----',
        '.----',
        '..---',
        '...--',
        '....-',
        '.....',
        '-....',
        '--...',
        '---..',
        '----.',
      ][i],
    ]),
)
export function encode(text: string) {
  const ticks: { start: number; len: number; char: string }[] = []
  let now = 0
  const words = text.trim().toUpperCase().split(/\s+/)
  words.forEach((word, w) => {
    if (w) now += 7
    word.split('').forEach((ch, c) => {
      if (c) now += 3
      morse[ch]?.split('').forEach((symbol, i) => {
        if (i) now++
        const len = symbol === '.' ? 1 : 3
        ticks.push({ start: now, len, char: ch })
        now += len
      })
    })
  })
  return {
    ticks,
    units: now,
    pattern: words
      .map((w) =>
        w
          .split('')
          .map((c) => morse[c])
          .join(' '),
      )
      .join(' / '),
  }
}
// Alternating paths with one send per tick. A retry of the first packet departs five ticks later.
export function transit(parallel: boolean, retry: boolean) {
  return [0, 1, 2, 3].map((i) => {
    const fast = parallel && i % 2 === 1
    const depart = i + (retry && i === 0 ? 5 : 0)
    return { id: i + 1, fast, depart, arrival: depart + (fast ? 2 : 5) }
  })
}
export function receiver(t: number, packets: ReturnType<typeof transit>) {
  const arrived = packets.filter((pkt) => pkt.arrival <= t)
  let sent = 0
  while (sent < packets.length && arrived.some((p) => p.id === sent + 1)) sent++
  return { delivered: arrived.filter((p) => p.id <= sent), waiting: arrived.filter((p) => p.id > sent) }
}
