import { useEffect, useRef, useState } from 'react'
import { RotateCcw, RotateCw } from 'lucide-react'
import { Range, Readout, fmt } from '../controls.tsx'
import { slope } from '../models.ts'
import type { mountBridge } from '../stone.ts'

export default function Aqueduct() {
  const [fall, setFall] = useState(12),
    [distance, setDistance] = useState(50)
  const [explode, separate] = useState(0)
  const [rotation, rotate] = useState(0)
  const [mode, setMode] = useState<'loading' | 'ready' | 'unavailable' | 'offline'>('loading')
  const canvas = useRef<HTMLCanvasElement>(null)
  const model = useRef<ReturnType<typeof mountBridge> | null>(null)
  const { cmPerKm, segment, percent } = slope(fall, distance)
  useEffect(() => {
    const target = canvas.current
    if (!target) return
    let cancelled = false
    // Keep the survey usable even if the separate Three.js bundle is slow or unavailable.
    import('../stone.ts').then(
      ({ mountBridge }) => {
        if (cancelled) return
        try {
          model.current = mountBridge(target)
          setMode('ready')
        } catch {
          setMode('unavailable')
        }
      },
      () => {
        if (!cancelled) setMode('offline')
      },
    )
    return () => {
      cancelled = true
      model.current?.dispose()
      model.current = null
    }
  }, [])
  useEffect(() => {
    model.current?.position(explode / 100, rotation)
  }, [explode, rotation])
  return (
    <div className="bridge">
      <div className="simulation">
        <div className="board stone">
          <canvas
            ref={canvas}
            style={{ visibility: mode === 'ready' ? 'visible' : 'hidden' }}
            aria-label="3D model of stone arch rings and a water channel. Drag to orbit, or use the rotation buttons."
          />
          {mode !== 'ready' ? (
            <>
              <img
                src={artwork}
                alt="The channel runs along the top of the arcade, with arches carrying weight to the piers."
              />
              <p role="status">
                {mode === 'loading'
                  ? 'Loading 3D view…'
                  : mode === 'offline'
                    ? 'The 3D view could not load.'
                    : 'WebGL is unavailable.'}{' '}
                Use the slope model below.
              </p>
            </>
          ) : (
            <div className="model-bar">
              <button title="Rotate left" aria-label="Rotate left" onClick={() => rotate((r) => r - 1)}>
                <RotateCcw />
              </button>
              <span>Drag to rotate · scroll to zoom</span>
              <button
                title="Rotate right"
                aria-label="Rotate right"
                onClick={() => rotate((r) => r + 1)}
              >
                <RotateCw />
              </button>
            </div>
          )}
        </div>
        <div className="controls">
          <h3>Channel survey</h3>
          <Range label="Total fall" min={0} max={30} step={0.5} unit=" m" value={fall} set={setFall} />
          <Range label="Route length" min={5} max={75} unit=" km" value={distance} set={setDistance} />
          {mode === 'ready' && (
            <Range
              label="Separate the blocks"
              min={0}
              max={100}
              unit="%"
              value={explode}
              set={separate}
            />
          )}
          <p>
            Follow the water along the top. The red centre stones complete the arches. The controls for
            fall and length change the survey below. The arcade illustrates the masonry at a fixed scale.
          </p>
        </div>
      </div>
      <div className="survey">
        <svg
          role="img"
          aria-label={
            'A ' + distance + ' kilometre route drops ' + fall + ' metres. Vertical scale exaggerated.'
          }
          viewBox="0 0 600 162"
        >
          <path d="M28 40H570V136H28Z" fill="#e9e6d9" />
          <path d="M28 40H570" stroke="#b24425" strokeWidth="2" strokeDasharray="5 5" />
          <path d={'M28 40L570 ' + (40 + fall * 3)} stroke="#27626a" strokeWidth={6} />
          <path d={'M571 40V' + (40 + fall * 3)} stroke="#b24425" strokeWidth="4" />
          <text x="77" y="26">
            Source
          </text>
          <text x="510" y="26">
            {fall} m fall
          </text>
          <text x="288" y="133">
            {distance} km
          </text>
        </svg>
        <div className="outputs" aria-live="polite">
          <Readout label="Mean fall per km" value={fmt(cmPerKm) + ' cm'} />
          <Readout label="Grade" value={fmt(percent, 4) + '%'} />
          <Readout label="Fall in 200 metres" value={fmt(segment) + ' cm'} />
        </div>
      </div>
    </div>
  )
}
const artwork = './labs/empires.jpg'
