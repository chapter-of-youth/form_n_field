import { ChevronDown } from 'lucide-react'

export function Select({ label, value, options, onChange }) {
  return (
    <div className="playground__select">
      <select
        aria-label={label}
        value={value}
        disabled={options.length < 2}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map(({ name, style }) => (
          <option key={name} value={name} style={style}>
            {name}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" />
    </div>
  )
}

export function Slider({ label, value, range: [min, max, step], onChange }) {
  return (
    <label className="playground__slider">
      {label}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  )
}
