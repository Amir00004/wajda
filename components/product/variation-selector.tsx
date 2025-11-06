"use client"

interface VariationOption {
  value: string
  label?: string
  color?: string
}

export default function VariationSelector({
  label,
  options,
  selected,
  onChange,
  isColor = false,
}: {
  label: string
  options: string[] | VariationOption[]
  selected: string
  onChange: (value: string) => void
  isColor?: boolean
}) {
  return (
    <div>
      <label className="block text-foreground font-medium mb-3">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const value = typeof option === "string" ? option : option.value
          const label = typeof option === "string" ? option : option.label
          const color = typeof option === "object" ? option.color : undefined

          return (
            <button
              key={value}
              onClick={() => onChange(value)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selected === value
                  ? "bg-primary text-primary-foreground ring-2 ring-accent"
                  : "bg-muted text-foreground hover:bg-primary/20"
              } ${isColor ? "flex items-center gap-2" : ""}`}
            >
              {isColor && color && (
                <div className="w-5 h-5 rounded-full border border-foreground/30" style={{ backgroundColor: color }} />
              )}
              {label || value}
            </button>
          )
        })}
      </div>
    </div>
  )
}
