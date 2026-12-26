import { useState } from 'react'
import { Range, Readout } from '../controls.tsx'
const make = (shape: string) =>
  Array.from({ length: 64 }, (_, i) => {
    const x = i % 8,
      y = Math.floor(i / 8)
    return shape === 'Twill'
      ? (x + y) % 4 < 2
      : shape === 'Diamond'
        ? Math.abs(x - 3.5) + Math.abs(y - 3.5) <= 4
        : shape === 'Plain'
          ? (x + y) % 2 === 0
          : false
  })
export default function Loom() {
  const [card, design] = useState(() => make('Twill'))
  const [reps, repeat] = useState(2)
  const [last, touch] = useState(-1)
  return (
    <div className="loom">
      <div className="controls">
        <h3>Punch the cards</h3>
        <div className="actions">
          {['Twill', 'Diamond', 'Plain', 'Clear'].map((v) => (
            <button
              className="btn soft"
              key={v}
              onClick={() => {
                design(make(v))
                touch(-1)
              }}
            >
              {v}
            </button>
          ))}
        </div>
        <div className="punch-grid">
          {card.map((on, i) => (
            <button
              key={i}
              aria-pressed={on}
              aria-label={'Card ' + (Math.floor(i / 8) + 1) + ', thread ' + ((i % 8) + 1)}
              className={last === i ? 'touched' : ''}
              onClick={() => {
                design(card.map((value, n) => (n === i ? !value : value)))
                touch(i)
              }}
            >
              <span />
            </button>
          ))}
        </div>
        <Range label="Repeats" min={1} max={3} value={reps} set={repeat} />
      </div>
      <div className="board loom-board">
        <svg
          role="img"
          aria-label={
            'A fabric swatch of ' +
            reps * 8 +
            ' rows. Teal threads rise through the ochre weft where cards are punched.'
          }
          viewBox="0 0 420 420"
        >
          <rect width="420" height="420" rx={5} fill="#2b4346" />
          {Array.from({ length: 24 }, (_, i) => (
            <g key={i}>
              <path d={'M' + (18 + i * 16) + ' 3V417'} stroke="#699c94" strokeWidth={12} />
              <path d={'M' + (15 + i * 16) + ' 3V417'} stroke="#9bb9ae" strokeWidth={2} />
            </g>
          ))}
          {Array.from({ length: 8 * reps }, (_, i) => (
            <g key={i}>
              <rect x="6" y={20 + i * 16} width="407" height="13" rx={5} fill="#d9a251" />
              <path d={'M7 ' + (23 + i * 16) + 'H411'} stroke="#ecc783" strokeWidth="2" />
              {Array.from({ length: 24 }, (_, j) => {
                const idx = (i % 8) * 8 + (j % 8)
                return (
                  <g key={j}>
                    {card[idx] && (
                      <rect
                        x={12 + j * 16}
                        y={18 + i * 16}
                        width="12"
                        height="17"
                        rx="2"
                        fill="#4d9890"
                        stroke="#316b66"
                      />
                    )}
                    {idx === last && (
                      <rect
                        x={11 + j * 16}
                        y={19 + i * 16}
                        width="14"
                        height="14"
                        fill="none"
                        stroke="#fff"
                        strokeWidth="2"
                      />
                    )}
                  </g>
                )
              })}
            </g>
          ))}
        </svg>
        <div className="outputs">
          <Readout value={card.filter(Boolean).length} label="Holes in the chain" />
          <Readout value={reps * 8} label="Rows woven" />
        </div>
        <p role="status">
          {last < 0
            ? 'The eight-thread motif repeats across three groups. Select a hole to change the weave.'
            : 'Card ' +
              (Math.floor(last / 8) + 1) +
              ' · thread ' +
              ((last % 8) + 1) +
              (card[last] ? ' raised' : ' lowered') +
              '. Changed positions are outlined in white.'}
        </p>
      </div>
    </div>
  )
}
