import { useState, useRef, useEffect } from 'react'
import { Play, Square } from 'lucide-react'
import { morse, encode } from '../models.ts'
import { Range, Readout, fmt } from '../controls.tsx'
export default function Telegraph() {
  const [text, set] = useState('SOS')
  const [unit, speed] = useState(110)
  const [position, move] = useState(-1)
  const [decoded, guess] = useState('')
  const [error, alert] = useState(false)
  const [challenge, change] = useState(0)
  const line = encode(text)
  const puzzles = ['MAP', 'WIRE', 'SEA', 'PORT', 'INK', 'LAMP']
  const key = puzzles[challenge]
  const player = useRef<AudioContext | null>(null),
    frame = useRef(0)
  function stop() {
    cancelAnimationFrame(frame.current)
    if (player.current) void player.current.close()
    player.current = null
    move(-1)
  }
  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current)
      void player.current?.close()
      player.current = null
    },
    [],
  )
  async function play() {
    if (player.current) {
      stop()
      return
    }
    try {
      const audio = new AudioContext()
      player.current = audio
      await audio.resume()
      if (player.current !== audio) return
      alert(false)
      const start = audio.currentTime + 0.08
      const tone = audio.createOscillator(),
        volume = audio.createGain()
      tone.frequency.value = 610
      volume.gain.value = 0
      tone.connect(volume)
      volume.connect(audio.destination)
      line.ticks.forEach((tick) => {
        const a = start + (tick.start * unit) / 1000
        const b = a + (tick.len * unit) / 1000
        volume.gain.setValueAtTime(0, a)
        volume.gain.linearRampToValueAtTime(0.08, a + 0.006)
        volume.gain.setValueAtTime(0.08, b - 0.006)
        volume.gain.linearRampToValueAtTime(0, b)
      })
      tone.start(start)
      tone.stop(start + (line.units * unit) / 1000)
      function show() {
        const phase = ((audio.currentTime - start) * 1000) / unit
        if (phase >= line.units) {
          stop()
          return
        }
        move(Math.max(0, phase))
        frame.current = requestAnimationFrame(show)
      }
      show()
    } catch {
      alert(true)
      stop()
    }
  }
  const active = position >= 0
  return (
    <div className="telegraph">
      <div className="simulation">
        <div className="board signal">
          <div className="tape" aria-label="Telegraph pattern">
            {line.pattern || '…'}
          </div>
          <svg viewBox="0 0 640 170" role="img" aria-label="Pulse lengths and gaps on a timeline">
            <path d="M20 112H620" stroke="#f3e7bb" strokeWidth="2" />
            {line.ticks.map((t) => {
              const x = 20 + (t.start * 600) / line.units,
                w = (t.len * 600) / line.units
              return (
                <rect
                  key={t.start}
                  x={x}
                  y="49"
                  width={w}
                  height="64"
                  rx="2"
                  fill={position >= t.start && position < t.start + t.len ? '#ffb359' : '#bedbd8'}
                />
              )
            })}
            {active && (
              <path
                d={'M' + (20 + (position * 600) / line.units) + ' 28v108'}
                stroke="#fff"
                strokeWidth={4}
              />
            )}
          </svg>
          <div className="outputs">
            <Readout label="Time units" value={line.units} />
            <Readout label="Signal duration" value={fmt((unit * line.units) / 1000) + ' s'} />
          </div>
        </div>
        <div className="controls">
          <label className="message">
            Message
            <input
              type="text"
              value={text}
              onChange={(e) => {
                stop()
                set(e.target.value.toUpperCase().replace(/[^A-Z0-9 ]/g, ''))
              }}
              maxLength={16}
            />
          </label>
          <p>Up to 16 letters, digits and spaces. Each dot takes one unit, a dash takes three.</p>
          <Range
            label="Dot length"
            value={unit}
            min={50}
            max={250}
            step={10}
            set={(n) => {
              stop()
              speed(n)
            }}
            unit=" ms"
          />
          <div className="actions">
            <button className="btn primary" disabled={!line.units} onClick={play}>
              {active ? (
                <>
                  <Square />
                  Stop
                </>
              ) : (
                <>
                  <Play />
                  Play signal
                </>
              )}
            </button>
            {['S', 'EEE'].map((v) => (
              <button
                key={v}
                className="btn soft"
                onClick={() => {
                  stop()
                  set(v)
                }}
              >
                {v}
              </button>
            ))}
          </div>
          {error && (
            <p role="alert">
              This browser cannot play the signal. Use the pulse diagram and timing figures.
            </p>
          )}
        </div>
      </div>
      <div className="decode">
        <h3>Decode a reply</h3>
        <p className="dots">{encode(key).pattern}</p>
        <div className="actions">
          <input
            type="text"
            aria-label="Decoded reply"
            placeholder="Your answer"
            maxLength={10}
            value={decoded}
            onChange={(e) => guess(e.target.value.toUpperCase())}
          />
          <button
            className="btn soft"
            onClick={() => {
              change((challenge + 1) % puzzles.length)
              guess('')
            }}
          >
            Another reply
          </button>
        </div>
        <p role="status">
          {decoded.trim()
            ? decoded.trim() === key
              ? 'Correct. The message says ' + key + '.'
              : 'Use the key below. Each space starts a new letter.'
            : 'Separate the groups into letters.'}
        </p>
        <details>
          <summary>International Morse key</summary>
          <div className="key">
            {Object.entries(morse).map(([letter, pattern]) => (
              <span key={letter}>
                <strong>{letter}</strong> {pattern}
              </span>
            ))}
          </div>
        </details>
      </div>
    </div>
  )
}
