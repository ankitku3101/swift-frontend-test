import type { PaymentOption } from '../../data/paymentOptions.ts'
import { nativeControlFont } from './styles.ts'

interface OptionPickerProps {
  /** Shown as logo tiles; options without a logo go in the dropdown. */
  options: PaymentOption[]
  placeholder: string
  value: string
  onChange: (key: string) => void
}

/** Logo tiles plus a "Select …" dropdown. Used by Wallet and Net Banking. */
export default function OptionPicker({ options, placeholder, value, onChange }: OptionPickerProps) {
  const tiles = options.filter((option) => option.logo)
  const others = options.filter((option) => !option.logo)
  // The dropdown only shows a value when the selection isn't one of the tiles.
  const dropdownValue = others.some((option) => option.key === value) ? value : ''

  return (
    <div>
      <div className="flex justify-between">
        {tiles.map((option) => (
          <button
            key={option.key}
            type="button"
            aria-pressed={option.key === value}
            onClick={() => onChange(option.key)}
            className={`m-[5px] h-[86px] w-full py-[5px] text-center ${option.key === value ? 'border border-accent' : ''}`}
          >
            {/* Full-height block: buttons centre content vertically, the reference tiles don't */}
            <span className="block h-full">
              <img src={option.logo} alt={option.name} className="inline h-10 max-w-none align-baseline" />
              <p className="mt-4 mb-0 text-xs">{option.name}</p>
            </span>
          </button>
        ))}
      </div>
      <div>
        <select
          value={dropdownValue}
          onChange={(event) => onChange(event.target.value)}
          className={`mt-[5px] h-[30px] w-full border border-muted bg-white p-0 text-muted ${nativeControlFont}`}
        >
          <option value="" disabled hidden>
            {placeholder}
          </option>
          {others.map((option) => (
            <option key={option.key} value={option.key}>
              {option.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
