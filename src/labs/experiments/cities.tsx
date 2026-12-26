import { useState } from 'react'
import { balance } from '../models.ts'
import { Range, Readout } from '../controls.tsx'

export default function Granary() {
  const [start, stock] = useState(120),
    [loss, spoil] = useState(5),
    [reserve, keep] = useState(25),
    [families, count] = useState(20),
    [ration, feed] = useState(4)
  const { lost, available, served, remaining, need } = balance(start, loss, reserve, families, ration)
  const taken = Math.min(available, need)
  const bins = [
    ['Spoiled', lost, '#a94c2d'],
    ['Seed', reserve, '#bb8125'],
    ['Distributed', taken, '#38776a'],
    ['Left', Math.max(0, remaining), '#b3c6c3'],
  ] as const
  return (
    <div className="simulation">
      <div className="board stock">
        <svg
          viewBox="0 0 600 318"
          role="img"
          aria-label={start + ' measures of grain, colour coded by destination'}
        >
          <path d="M14 71 300 8 586 71Z" fill="#b96f43" stroke="#81563a" strokeWidth="3" />
          <path d="M42 76V285H558V76Z" fill="#faf4e5" stroke="#ab835b" strokeWidth="6" />
          {Array.from({ length: start }, (_, i) => (
            <rect
              key={i}
              x={53 + (i % 20) * 24.8}
              y={258 - Math.floor(i / 20) * 19}
              width={21.2}
              height="15"
              rx="4"
              fill={bins[i < lost ? 0 : i < lost + reserve ? 1 : i < lost + reserve + taken ? 2 : 3][2]}
            />
          ))}
          <path d="M24 292H576V307H24Z" fill="#785938" />
        </svg>
        <div className="legend">
          {bins.map(([name, n, col]) => (
            <span key={name}>
              <i style={{ background: col }} />
              {name} · {n}
            </span>
          ))}
        </div>
        <div className="outputs">
          <Readout label="Households fully served" value={served + ' / ' + families} />
          <Readout
            label={remaining < 0 ? 'Measures short' : 'Surplus measures'}
            value={Math.abs(remaining)}
          />
        </div>
      </div>
      <div className="controls">
        <Range label="Starting measures" min={80} max={200} value={start} set={stock} />
        <Range label="Spoilage" min={0} max={30} unit="%" value={loss} set={spoil} />
        <Range label="Seed reserve" min={0} max={45} value={reserve} set={keep} />
        <Range label="Households" min={5} max={30} value={families} set={count} />
        <Range label="Ration per household" min={1} max={6} value={ration} set={feed} />
        <p aria-live="polite">
          {start} − {lost} − {reserve} = {available} available for {need} requested. Losses round up.
          Each block is one measure.
        </p>
      </div>
    </div>
  )
}
