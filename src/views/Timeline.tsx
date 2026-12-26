import { geoDistance, geoGraticule10, geoOrthographic, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { Topology, GeometryCollection } from 'topojson-specification'
import world from 'world-atlas/land-110m.json'
import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronDown, Crosshair, Globe2, MapPin, Search } from 'lucide-react'
import { art, eras, ordered } from '../content/index.ts'
import type { Lesson } from '../content/index.ts'
import { Heading, Next, Save } from '../common.tsx'
import './timeline.css'
const map = world as unknown as Topology<{ land: GeometryCollection }>
const land = feature(map, map.objects.land)
const grid = geoGraticule10()
function Globe({
  focus,
  select,
  visible,
}: {
  focus: Lesson
  select: (l: Lesson) => void
  visible: Lesson[]
}) {
  const [centre, setCentre] = useState(focus.coords)
  const start = useRef<{ x: number; y: number; lon: number; lat: number } | null>(null)
  const moved = useRef(false)
  const [lon, lat] = centre
  const projection = geoOrthographic().scale(223).translate([250, 250]).rotate([-lon, -lat])
  const path = geoPath(projection)
  const aim = (x: number, y: number) =>
    setCentre([((((x + 540) % 360) + 360) % 360) - 180, Math.max(-89, Math.min(89, y))])
  return (
    <div className="globe">
      <svg
        viewBox="0 0 500 500"
        role="group"
        aria-label="Globe. Use arrow keys to rotate or select an event in the list."
        tabIndex={0}
        onKeyDown={(e) => {
          const d = (
            {
              ArrowRight: [15, 0],
              ArrowLeft: [-15, 0],
              ArrowUp: [0, 15],
              ArrowDown: [0, -15],
            } as Record<string, number[]>
          )[e.key]
          if (d) {
            e.preventDefault()
            aim(lon + d[0], lat + d[1])
          }
        }}
        onPointerDown={(e) => {
          start.current = { x: e.clientX, y: e.clientY, lon, lat }
          moved.current = false
          ;(e.target as Element).setPointerCapture(e.pointerId)
        }}
        onPointerUp={() => {
          start.current = null
        }}
        onPointerCancel={() => {
          start.current = null
        }}
        onPointerMove={(e) => {
          const s = start.current
          if (!s) return
          const dx = e.clientX - s.x,
            dy = e.clientY - s.y
          if (Math.abs(dx) + Math.abs(dy) < 4) return
          moved.current = true
          const speed = 200 / e.currentTarget.getBoundingClientRect().width
          aim(s.lon - dx * speed, s.lat + dy * speed)
        }}
      >
        <defs>
          <radialGradient id="sea" cx=".35" cy=".3" r=".75">
            <stop stopColor="#448a89" />
            <stop offset="1" stopColor="#163d47" />
          </radialGradient>
          <radialGradient id="shade" cx=".4" cy=".35" r=".6">
            <stop offset=".6" stopColor="#091c22" stopOpacity="0" />
            <stop offset="1" stopColor="#091c22" stopOpacity=".39" />
          </radialGradient>
        </defs>
        <circle
          cx="250"
          cy="250"
          r="238"
          stroke="#ddc794"
          fill="none"
          strokeDasharray="1 5"
          strokeWidth="6"
        />
        <circle cx="250" cy="250" r="223" fill="url(#sea)" />
        <path d={path(land) ?? ''} fill="#ddc692" stroke="#ffe8b8" strokeWidth=".8" />
        <path d={path(grid) ?? ''} fill="none" stroke="#ffffff" strokeOpacity=".22" strokeWidth=".75" />
        <circle cx="250" cy="250" r="223" fill="url(#shade)" />
        {[...visible.filter((l) => l !== focus), focus].map((l) => {
          if (geoDistance(centre, l.coords) > Math.PI / 2) return null
          const [x, y] = projection(l.coords)!
          return (
            <g
              key={l.id}
              onClick={() => {
                if (!moved.current) {
                  select(l)
                  setCentre(l.coords)
                }
              }}
              className="spot"
            >
              <title>{l.place + ' · ' + l.title}</title>
              <circle
                cx={x}
                cy={y}
                r={focus === l ? 15 : 8}
                fill={focus === l ? '#93351766' : 'transparent'}
              />
              <circle
                cx={x}
                cy={y}
                r={focus === l ? 8 : 4}
                stroke="white"
                strokeWidth={focus === l ? 3 : 1}
                fill={focus === l ? '#bf421d' : '#203437'}
              />
            </g>
          )
        })}
      </svg>
      <div className="globe-bar">
        <button aria-label="Rotate west" onClick={() => aim(lon - 20, lat)}>
          <ArrowLeft />
        </button>
        <button onClick={() => setCentre(focus.coords)}>
          <Crosshair size={16} />
          Recenter
        </button>
        <button aria-label="Rotate east" onClick={() => aim(lon + 20, lat)}>
          <ArrowRight />
        </button>
      </div>
    </div>
  )
}
export default function Timeline({ initial }: { initial: string }) {
  const [choice, choose] = useState(ordered.find((l) => l.id === initial) ?? ordered[0])
  const [era, change] = useState(-1)
  const [q, search] = useState('')
  const [anchor, compare] = useState<Lesson | null>(null)
  const rows = ordered.filter(
    (l) =>
      (era === -1 || era === l.era) &&
      [l.title, l.place, l.date, l.topic].join(' ').toLowerCase().includes(q.trim().toLowerCase()),
  )
  const focus = rows.includes(choice) ? choice : rows[0]
  const pos = rows.indexOf(focus)
  const stage = useRef<HTMLDivElement>(null)
  return (
    <div className="shell timeline">
      <Heading eyebrow="Timeline & globe" title="History in place">
        Travel through the course in date order. Rotate the globe or pick a moment to explore the
        connections between places.
      </Heading>
      <div className="filters">
        <label className="find">
          <Search />
          <input
            type="search"
            placeholder="Find a place, topic or event"
            aria-label="Find events"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <label className="select">
          <select
            aria-label="Filter timeline by era"
            value={era}
            onChange={(e) => change(Number(e.target.value))}
          >
            <option value={-1}>All eras</option>
            {eras.map((e, i) => (
              <option value={i} key={e.id}>
                {e.title}
              </option>
            ))}
          </select>
          <ChevronDown />
        </label>
      </div>
      {focus ? (
        <>
          <div className="atlas" ref={stage}>
            <Globe key={focus.id} focus={focus} visible={rows} select={choose} />
            <div className="moment">
              <div className="between">
                <div className="eyebrow">{focus.date}</div>
                <Save lesson={focus} />
              </div>
              <h2>{focus.title}</h2>
              <span className="inline">
                <MapPin size={17} />
                {focus.place}
              </span>
              <p>{focus.lead}</p>
              <div className="actions">
                <Next path={'lesson/' + focus.id}>Read lesson</Next>
                <button className="btn soft" onClick={() => compare(anchor ? null : focus)}>
                  {anchor ? 'End comparison' : 'Compare'}
                </button>
              </div>
            </div>
          </div>
          <div className="time-slider">
            <button
              className="icon-btn"
              disabled={pos === 0}
              aria-label="Previous event"
              onClick={() => choose(rows[pos - 1])}
            >
              <ArrowLeft />
            </button>
            <input
              type="range"
              min="0"
              max={rows.length - 1}
              value={pos}
              aria-label="Event in chronological order"
              aria-valuetext={focus.date + ' ' + focus.title}
              disabled={rows.length === 1}
              onChange={(e) => choose(rows[Number(e.target.value)])}
            />
            <span>
              {pos + 1} / {rows.length}
            </span>
            <button
              className="icon-btn"
              aria-label="Next event"
              disabled={pos === rows.length - 1}
              onClick={() => choose(rows[pos + 1])}
            >
              <ArrowRight />
            </button>
          </div>
          {anchor && (
            <div className="comparison" aria-live="polite">
              <h3>Compare two moments</h3>
              {[anchor, focus].map((l, i) =>
                i === 1 && l === anchor ? (
                  <p key="prompt">Move along the timeline or pick another event below.</p>
                ) : (
                  <a key={l.id} href={'#/lesson/' + l.id}>
                    <img src={art(l.era)} alt="" />
                    <div>
                      <small>
                        {l.place} · {l.date}
                      </small>
                      <h3>{l.title}</h3>
                      <p>{l.lens}</p>
                    </div>
                  </a>
                ),
              )}
              {anchor !== focus && (
                <p>
                  Which constraint is shared? Give one reason the solution from {anchor.place} might fail
                  in {focus.place}.
                </p>
              )}
            </div>
          )}
          <p className="map-caption">
            <Globe2 size={17} /> Modern coastlines from Natural Earth. Pins are approximate reference
            points. Dates use representative years for broad periods. Each step is one lesson, so the
            time between steps varies.
          </p>
          <div className="timeline-table">
            {rows.map((l) => (
              <button
                key={l.id}
                aria-current={l === focus ? 'step' : undefined}
                onClick={() => {
                  choose(l)
                  stage.current?.scrollIntoView({ block: 'start' })
                }}
              >
                <span>{l.date}</span>
                <strong>{l.title}</strong>
                <span>{l.place}</span>
                <ArrowRight size={17} />
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="empty">
          <p>No matching moments.</p>
          <button
            className="link"
            onClick={() => {
              search('')
              change(-1)
            }}
          >
            Show all events
          </button>
        </div>
      )}
    </div>
  )
}
