import { useState } from 'react'
import { paths, travel } from '../models.ts'
import { Range, Readout } from '../controls.tsx'
export default function Network() {
  const [closed, set] = useState<number[]>([])
  const [wait, delay] = useState(0)
  const options = travel(closed, wait),
    best = options[0]?.days
  const selected = options.filter((o) => o.days === best)
  return (
    <div className="simulation">
      <div className="board routes">
        <svg
          viewBox="0 0 620 390"
          role="img"
          aria-label={
            selected.length
              ? 'Fastest via ' + selected.map((o) => paths[o.i].via).join(' or ')
              : 'No route open'
          }
        >
          <path
            d="M20 60 Q260 230 590 50M20 35 Q280 200 590 30M10 330 Q300 220 610 350M10 360 Q200 250 600 370"
            stroke="#dfc69c"
            fill="none"
            strokeWidth={2}
          />
          {paths.map((path, i) => {
            const y = 62 + i * 130
            const on = selected.some((r) => r.i === i),
              off = closed.includes(i),
              color = off ? '#896957' : on ? '#116755' : '#405760'
            return (
              <g key={i}>
                <path
                  d={'M74 192 L310 ' + y + ' L546 192'}
                  fill="none"
                  stroke={color}
                  strokeWidth={on ? 7 : 3}
                  strokeDasharray={off ? '6 8' : undefined}
                />
                {path.legs.map((v, j) => (
                  <g key={j}>
                    <circle
                      cx={192 + j * 236}
                      cy={(y + 192) / 2}
                      r={20}
                      stroke={color}
                      strokeWidth={2}
                      fill="#faf6e9"
                    />
                    <text x={192 + j * 236} y={(y + 192) / 2 + 7}>
                      {v}
                    </text>
                  </g>
                ))}
                <circle cx={310} cy={y} r={14} fill={color} stroke="#fbf9ea" strokeWidth={4} />
                <text x={310} y={i === 2 ? y + 41 : y - 24}>
                  {path.via}
                  {off ? ' ×' : i === 1 && wait ? ' +' + wait : ''}
                </text>
              </g>
            )
          })}
          {[74, 546].map((x, j) => (
            <g key={x}>
              <rect x={x - 17} y="175" width="34" height="34" rx={5} fill="#a44726" />
              <text x={x} y="243">
                {j ? 'Market' : 'Mine'}
              </text>
            </g>
          ))}
        </svg>
        <div className="outputs">
          <Readout label="Fastest journey" value={best ? best + ' days' : 'No route'} />
          <Readout label="Open routes" value={options.length} />
        </div>
      </div>
      <div className="controls">
        <h3>Open routes</h3>
        {paths.map((path, i) => (
          <label className="check" key={i}>
            <input
              type="checkbox"
              checked={!closed.includes(i)}
              onChange={() => set((old) => (old.includes(i) ? old.filter((x) => x !== i) : [...old, i]))}
            />
            {path.name}
          </label>
        ))}
        <Range label="Delay at the well" value={wait} unit=" days" min={0} max={9} set={delay} />
        <p aria-live="polite">
          {selected.length
            ? 'Fastest via ' +
              selected.map((o) => paths[o.i].via).join(' or ') +
              '. The numbers on the links show days of travel.'
            : 'All routes are closed. Reopen one to reconnect the market.'}
        </p>
      </div>
    </div>
  )
}
