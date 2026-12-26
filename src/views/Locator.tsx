import { memo, useId } from 'react'
import { geoAzimuthalEqualArea, geoPath } from 'd3-geo'
import type { Lesson } from '../content/types.ts'
import { land, grid } from './geography.ts'

// Reference places are approximate. This equal-area projection and the globe
// share the same present-day coastline data. Neither draws historical borders.
const paths = new Map<string, { coast: string; lines: string }>()
function regional(l: Lesson) {
  const saved = paths.get(l.id)
  if (saved) return saved
  const [lon, lat] = l.coords
  const geo = geoAzimuthalEqualArea()
    .rotate([-lon, -lat])
    .translate([260, 120])
    .scale(302)
    .precision(0.55)
    .clipExtent([
      [-2, -2],
      [522, 242],
    ])
  const draw = geoPath(geo)
  const result = { coast: draw(land) ?? '', lines: draw(grid) ?? '' }
  paths.set(l.id, result)
  return result
}

export default memo(function Locator({ lesson: l }: { lesson: Lesson }) {
  const { coast, lines } = regional(l)
  const id = 'sea' + useId().replace(/[^a-zA-Z0-9]/g, '')
  return (
    <svg
      className="locator"
      viewBox="0 0 520 240"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={id} cy=".32" r=".88">
          <stop stopColor="#4c8981" />
          <stop offset="1" stopColor="#234f57" />
        </radialGradient>
      </defs>
      <rect width="520" height="240" fill={'url(#' + id + ')'} />
      <path d={coast} fill="#173c43" stroke="#163c43" strokeWidth="7" opacity=".35" />
      <path d={coast} fill="#e8cc92" stroke="#ffebbb" strokeWidth="1.75" />
      <path d={lines} fill="none" stroke="#162e35" strokeWidth=".7" opacity=".34" />
      <path
        d={lines}
        fill="none"
        stroke="#fff2cd"
        strokeWidth=".86"
        opacity=".36"
        transform="translate(1 1)"
      />
      <circle
        cx="260"
        cy="120"
        r="34"
        fill="#ab3f1917"
        stroke="#993814"
        strokeWidth="1.8"
        strokeDasharray="3 5"
      />
      <circle cx="260" cy="120" r="15.5" fill="#b7441e" stroke="#fffdf6" strokeWidth="4" />
      <circle cx="260" cy="120" r="4.4" fill="#fff5da" />
      <g transform="translate(479 45)">
        <circle r="20" fill="#17353a" opacity=".86" />
        <path d="M0 -15L7 9 0 5 -7 9Z" fill="#fcf4d8" />
        <path d="M0 -15L0 5 7 9Z" fill="#e2aa6a" />
      </g>
    </svg>
  )
})
