import { useState } from 'react'
import { ArrowDown, Layers3 } from 'lucide-react'
const finds = [
  ['A · Pot sherd', 'Red ceramic fragments among dark soil near the surface.', '#937056'],
  ['B · Hearth', 'A blackened patch with charcoal and burnt stones.', '#c2875d'],
  ['C · Stone flake', 'Sharp grey flakes on pale gravel, below the hearth.', '#d7b585'],
]
export default function Dig() {
  const [depth, dig] = useState(0)
  const [pit, reveal] = useState(false)
  const [answer, guess] = useState('')
  return (
    <div className="simulation">
      <div className="board dig">
        <svg
          viewBox="0 0 610 410"
          role="img"
          aria-label={
            'Excavation cutaway. ' +
            (depth ? finds[depth - 1][1] : 'Three layers await excavation.') +
            (pit ? ' A later pit cuts all three layers. A bead lies at the bottom of its fill.' : '')
          }
        >
          <rect width={610} height={410} fill="#e6e7d9" />
          <path d="M0 108L35 74 91 84 214 33 312 70 460 14 610 88V128H0Z" fill="#acbcab" />
          <path d="M0 95Q156 52 326 89T610 98V131H0Z" fill="#758d74" />
          {finds.map(([label, , col], i) => (
            <g key={label} opacity={depth > i + 1 ? 0.42 : 1}>
              <rect x={0} y={114 + i * 95} width={610} height={98} fill={col} />
              {Array.from({ length: 64 }, (_, j) => (
                <ellipse
                  key={j}
                  cx={(j * 49 + i * 23) % 610}
                  cy={121 + i * 95 + ((j * j * 23) % 84)}
                  rx={1 + (j % 9)}
                  ry={1 + (j % 5)}
                  fill={j % 2 ? '#4e2a2226' : '#fff8dd44'}
                />
              ))}
              <rect
                x={19}
                y={142 + i * 95}
                rx={7}
                width={depth > i ? 182 : 45}
                height={42}
                fill="#fff8e4"
              />
              <text x={depth > i ? 110 : 41} y={171 + i * 95}>
                {depth > i ? label : label[0]}
              </text>
            </g>
          ))}
          {depth >= 1 && (
            <g transform="translate(300 159) rotate(-14)">
              <path
                d="M-46-16H42L26-5L11 27H-12L-19 19L-33 20Z"
                fill="#ce5e32"
                stroke="#78391d"
                strokeWidth={3}
              />
              <path
                d="M-43-7H36M-30 6L-18 0L-6 6L8 0L19 6"
                fill="none"
                stroke="#f7cc7e"
                strokeWidth={5}
              />
            </g>
          )}
          {depth >= 2 && (
            <g transform="translate(300 260)">
              <ellipse rx={78} ry={23} fill="#654536" />
              {Array.from({ length: 14 }, (_, i) => (
                <ellipse
                  key={i}
                  rx={10}
                  ry={6}
                  cx={63 * Math.cos((i * Math.PI) / 7)}
                  cy={22 * Math.sin((i * Math.PI) / 7)}
                  fill="#343e40"
                />
              ))}
              <path d="M-29 -7L33 9M-34 9L25-8" stroke="#402e27" strokeWidth={7} />
            </g>
          )}
          {depth >= 3 && (
            <g transform="translate(300 351)">
              <path d="M-32 13L18-31 42-17 11 19-22 25Z" fill="#566466" />
              <path d="M-32 13L18-31 8-4Z" fill="#91a5a3" />
              <path d="M11 19L8-4 42-17Z" fill="#3c4b4b" />
            </g>
          )}
          {pit && (
            <g>
              <path
                d="M425 114Q448 198 448 346C462 395 558 388 559 340L580 114Z"
                stroke="#603723"
                fill="#774830"
                strokeDasharray="7 5"
                strokeWidth={3}
              />
              <circle cx="503" cy="345" r="16" fill="#2a9289" stroke="#c7ebe5" strokeWidth="2" />
              <circle cx="503" cy="345" r="5" fill="#382f26" />
              <text style={{ fill: 'white' }} x="507" y="189">
                D · Pit
              </text>
              <text style={{ fill: 'white' }} x="503" y="313">
                Bead
              </text>
            </g>
          )}
        </svg>
        <p>Vertical section · {depth} of 3 deposits examined</p>
      </div>
      <div className="controls">
        <h3>{pit ? 'A later cut' : depth ? finds[depth - 1][0] : 'Start at the surface'}</h3>
        <p aria-live="polite">
          {pit
            ? 'A pit cuts through all three deposits. A bead was buried in the pit at the same depth as the flake.'
            : depth
              ? finds[depth - 1][1]
              : 'Expose the finds one layer at a time. Watch how the position of each object relates to the others.'}
        </p>
        {depth < 3 ? (
          <button className="btn primary" onClick={() => dig(depth + 1)}>
            <ArrowDown />
            Examine layer {depth + 1}
          </button>
        ) : !pit ? (
          <button className="btn primary" onClick={() => reveal(true)}>
            <Layers3 />
            Reveal the pit
          </button>
        ) : (
          <>
            <strong>Which was deposited first?</strong>
            <div className="actions">
              {['Flake', 'Bead', 'Same time'].map((s) => (
                <button
                  key={s}
                  className="btn soft"
                  aria-pressed={answer === s}
                  onClick={() => guess(s)}
                >
                  {s}
                </button>
              ))}
            </div>
            {answer && (
              <p role="status">
                {answer === 'Flake'
                  ? 'Correct. The pit was dug after layer C formed.'
                  : 'Look at the cut. The layer had to exist before anyone could dig through it.'}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  )
}
