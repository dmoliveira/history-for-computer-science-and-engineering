import { useState } from 'react'
import { Range, Readout, fmt } from '../controls.tsx'
import { costs } from '../models.ts'
export default function Press() {
  const [copies, set] = useState(10),
    [setup, prepare] = useState(20),
    [hand, write] = useState(4),
    [press, print] = useState(0.5)
  const result = costs(copies, setup, hand, press)
  const ceiling = Math.ceil(Math.max(hand * 30, setup + press * 30) / 20) * 20
  const y = (hours: number) => 320 - (hours / ceiling) * 267
  const x = (n: number) => 62 + 16.5 * n
  const series = [
    ['By hand', hand, 0, '#a74421'],
    ['Press', press, setup, '#21685c'],
  ] as const
  return (
    <div className="simulation">
      <div className="board">
        <svg
          viewBox="0 0 600 398"
          role="img"
          aria-label="Total labour in hours by number of pages copied"
        >
          <text x="79" y="27" fontSize="19">
            Hours
          </text>
          {[0, 0.25, 0.5, 0.75, 1].map((f) => (
            <g key={f}>
              <text x="32" y={y(ceiling * f) + 6}>
                {ceiling * f}
              </text>
              <path stroke="#cfcbbb" d={'M62 ' + y(ceiling * f) + 'H558'} />
            </g>
          ))}
          {[0, 5, 10, 15, 20, 25, 30].map((n) => (
            <text key={n} x={x(n)} y={349}>
              {n}
            </text>
          ))}
          <text x={303} y="383">
            Copies
          </text>
          <path d={'M' + x(copies) + ' 52V320'} stroke="#535e59" strokeWidth={2} strokeDasharray="4 6" />
          {series.map(([name, m, c, col]) => (
            <g key={name}>
              <path d={'M62 ' + y(c) + 'L557 ' + y(c + m * 30)} stroke={col} strokeWidth={5} />
              <circle
                cx={x(copies)}
                cy={y(c + copies * m)}
                r={8}
                fill={col}
                stroke="#fff"
                strokeWidth={2}
              />
            </g>
          ))}
        </svg>
        <div className="legend">
          {series.map(([name, , , c]) => (
            <span key={name}>
              <i style={{ background: c }} />
              {name}
            </span>
          ))}
        </div>
        <div className="outputs">
          <Readout label="Copying by hand" value={fmt(result.hand) + ' h'} />
          <Readout label="Printing" value={fmt(result.press) + ' h'} />
        </div>
      </div>
      <div className="controls">
        <Range label="Copies" min={1} max={30} value={copies} set={set} />
        <Range label="Type setup" unit=" h" min={5} max={60} value={setup} set={prepare} />
        <Range
          label="Handwriting per copy"
          unit=" h"
          min={1}
          max={8}
          step={0.5}
          value={hand}
          set={write}
        />
        <Range
          label="Printing per copy"
          unit=" h"
          min={0.25}
          max={2}
          step={0.25}
          value={press}
          set={print}
        />
        <p aria-live="polite">
          {result.first
            ? 'The press first saves time at ' + result.first + ' copies.'
            : 'The press cannot recover its setup cost at these rates.'}{' '}
          {result.hand === result.press
            ? 'Equal hours at this volume.'
            : (result.hand > result.press ? 'Printing' : 'Copying') +
              ' saves ' +
              fmt(Math.abs(result.hand - result.press)) +
              ' hours here.'}
        </p>
      </div>
    </div>
  )
}
