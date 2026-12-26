import { useState } from 'react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { transit, receiver } from '../models.ts'
import { Range, Readout } from '../controls.tsx'
export default function Packets() {
  const [parallel, split] = useState(true)
  const [retry, lose] = useState(false)
  const [t, tick] = useState(0)
  const packets = transit(parallel, retry)
  const end = Math.max(...packets.map((p) => p.arrival))
  const { delivered, waiting } = receiver(t, packets)
  const names = (ps: typeof packets) => (ps.length ? ps.map((p) => p.id).join(' · ') : '—')
  return (
    <div className="simulation">
      <div className="board packets">
        <svg
          viewBox="0 0 650 360"
          role="img"
          aria-label={'At tick ' + t + ', waiting ' + names(waiting) + ', delivered ' + names(delivered)}
        >
          {[0, 1].map((i) => (
            <g key={i}>
              <path
                d={'M88 180 Q325 ' + (i ? 382 : -22) + ' 562 180'}
                stroke={i ? '#b57145' : '#297674'}
                fill="none"
                strokeWidth={5}
                strokeDasharray={i && !parallel ? '8 12' : undefined}
              />
              <text x="325" y={i ? 334 : 39}>
                {i ? 'Fast path · 2 ticks' : 'Slow path · 5 ticks'}
              </text>
            </g>
          ))}
          {[87, 563].map((x, i) => (
            <g key={x}>
              <rect x={x - 60} y={151} width="120" height="58" rx={12} fill="#173a40" />
              <text x={x} y={187} style={{ fill: '#fff' }}>
                {i ? 'Receiver' : 'Sender'}
              </text>
            </g>
          ))}
          {packets.map((pkt) => {
            const r = (t - pkt.depart) / (pkt.arrival - pkt.depart)
            if (r < 0 || r >= 1) return null
            const x = r === 0 ? 88 : 88 + 474 * r,
              y = r === 0 ? 115 : 180 + (pkt.fast ? 404 : -404) * r * (1 - r)
            return (
              <g key={pkt.id} transform={'translate(' + x + ' ' + y + ')'}>
                <circle r="22" fill="#a43e1b" stroke="#fff3ce" strokeWidth={3} />
                <text y={7} style={{ fill: 'white' }}>
                  {pkt.id}
                </text>
              </g>
            )
          })}
        </svg>
        <div className="outputs">
          <Readout label="Waiting for a gap" value={names(waiting)} />
          <Readout label="Released in order" value={names(delivered)} />
        </div>
      </div>
      <div className="controls">
        <h3>Packet delivery</h3>
        <label className="check">
          <input
            type="checkbox"
            checked={parallel}
            onChange={() => {
              split(!parallel)
              tick(0)
            }}
          />
          Alternate paths
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={retry}
            onChange={() => {
              lose(!retry)
              tick(0)
            }}
          />
          Lose packet 1 and retry
        </label>
        <Range label="Time" min={0} max={end} value={t} set={tick} unit=" ticks" />
        <div className="actions">
          <button className="btn primary" disabled={t === end} onClick={() => tick(t + 1)}>
            Step <ArrowRight />
          </button>
          <button className="btn soft" onClick={() => tick(0)}>
            <RotateCcw />
            Restart
          </button>
        </div>
        <p aria-live="polite">
          Tick {t}. {retry && t < 5 ? 'Packet 1 was lost. Retry at tick 5. ' : ''}
          {t === end
            ? 'All four packets were delivered.'
            : waiting.length
              ? 'Buffered ' + names(waiting) + '. Waiting for packet ' + (delivered.length + 1) + '.'
              : 'A number above the sender marks a new departure.'}
        </p>
      </div>
    </div>
  )
}
