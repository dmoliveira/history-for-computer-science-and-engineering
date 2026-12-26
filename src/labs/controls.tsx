export function Range({
  label,
  value,
  unit = '',
  min,
  max,
  step = 1,
  set,
}: {
  label: string
  value: number
  unit?: string
  min: number
  max: number
  step?: number
  set: (v: number) => void
}) {
  return (
    <label className="range">
      <span>
        {label}
        <strong>
          {value}
          {unit}
        </strong>
      </span>
      <input
        aria-label={label}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => set(+e.target.value)}
      />
    </label>
  )
}
export function fmt(n: number, places = 2) {
  return +n.toFixed(places)
}
export function Readout({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="readout">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}
