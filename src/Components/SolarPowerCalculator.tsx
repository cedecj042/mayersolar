import { useMemo, useState } from 'react'

type SolarPowerCalculatorProps = { isDark: boolean }

type SliderProps = {
  label: string
  value: number
  min: number
  max: number
  step: number
  displayValue: string
  onChange: (value: number) => void
  isDark: boolean
}

function Slider({ label, value, min, max, step, displayValue, onChange, isDark }: SliderProps) {
  const progress = ((value - min) / (max - min)) * 100

  return (
    <label className="block normal-case tracking-normal">
      <span className="mb-3 flex items-end justify-between gap-4">
        <span className={`text-sm font-medium normal-case tracking-normal ${isDark ? 'text-cloud/70' : 'text-night/65'}`}>{label}</span>
        <output className="text-lg font-semibold normal-case tracking-[-.03em]">{displayValue}</output>
      </span>
      <input
        className="solar-range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{
          background: `linear-gradient(to right, ${isDark ? '#fedb69' : '#043b6d'} 0%, ${isDark ? '#fedb69' : '#043b6d'} ${progress}%, ${isDark ? 'rgba(255,255,255,.14)' : 'rgba(2,26,51,.14)'} ${progress}%, ${isDark ? 'rgba(255,255,255,.14)' : 'rgba(2,26,51,.14)'} 100%)`,
        }}
      />
    </label>
  )
}

const round = (value: number, digits = 0) => Number(value.toFixed(digits))
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

export default function SolarPowerCalculator({ isDark }: SolarPowerCalculatorProps) {
  const [monthlyBill, setMonthlyBill] = useState(220)
  const [electricityRate, setElectricityRate] = useState(.2)
  const [coverage, setCoverage] = useState(80)
  const [sunHours, setSunHours] = useState(4.5)

  const results = useMemo(() => {
    const monthlyUse = monthlyBill / electricityRate
    const annualUse = monthlyUse * 12
    const annualProduction = annualUse * (coverage / 100)
    const systemSize = annualProduction / (sunHours * 365 * .8)

    return {
      systemSize: round(systemSize, 1),
      annualProduction: round(annualProduction),
      annualSavings: round(annualProduction * electricityRate),
      remainingBill: round(monthlyBill * (1 - coverage / 100)),
    }
  }, [monthlyBill, electricityRate, coverage, sunHours])

  const output = [
    { value: `${results.systemSize} kW`, label: 'System size' },
    { value: `${number.format(results.annualProduction)} kWh`, label: 'Annual production' },
    { value: money.format(results.annualSavings), label: 'Annual savings' },
    { value: money.format(results.remainingBill), label: 'Monthly grid bill' },
  ]

  return (
    <section id="solar-calculator" className={`relative z-10 px-6 py-24 transition-colors duration-700 lg:px-12 lg:py-32 ${isDark ? 'bg-night text-white' : 'bg-soft-white text-night'}`}>
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 max-w-3xl">
          <p className={`mb-3 text-xs font-bold uppercase tracking-[.22em] ${isDark ? 'text-sun-gold' : 'text-mayer-blue'}`}>Solar calculator</p>
          <h2 className="text-3xl font-semibold leading-[1.05] tracking-[-.035em] sm:text-4xl lg:text-5xl">Estimate your solar needs.</h2>
        </header>

        <div className={`grid border lg:grid-cols-[.9fr_1.1fr] ${isDark ? 'border-white/20' : 'border-night/15'}`}>
          <div className={`space-y-9 p-6 sm:p-10 lg:border-r ${isDark ? 'lg:border-white/20' : 'lg:border-night/15'}`}>
            <Slider label="Monthly electric bill" value={monthlyBill} min={50} max={600} step={10} displayValue={money.format(monthlyBill)} onChange={setMonthlyBill} isDark={isDark} />
            <Slider label="Electricity rate" value={electricityRate} min={.1} max={.5} step={.01} displayValue={`$${electricityRate.toFixed(2)} / kWh`} onChange={setElectricityRate} isDark={isDark} />
            <Slider label="Solar coverage" value={coverage} min={25} max={100} step={5} displayValue={`${coverage}%`} onChange={setCoverage} isDark={isDark} />
            <Slider label="Daily peak sun" value={sunHours} min={3} max={7} step={.1} displayValue={`${sunHours.toFixed(1)} hrs`} onChange={setSunHours} isDark={isDark} />
          </div>

          <div className={`relative overflow-hidden ${isDark ? 'bg-mayer-blue/20' : 'bg-cloud/45'}`} aria-live="polite">
            <div className="grid h-full sm:grid-cols-2">
              {output.map((item) => (
                <div key={item.label} className={`flex min-h-44 flex-col justify-end border-b p-6 sm:p-8 sm:odd:border-r ${isDark ? 'border-white/15' : 'border-night/10'}`}>
                  <strong className={`text-2xl font-semibold tracking-[-.05em] sm:text-3xl ${isDark ? 'text-sun-gold' : 'text-mayer-blue'}`}>{item.value}</strong>
                  <span className={`mt-2 text-xs leading-5 ${isDark ? 'text-cloud/60' : 'text-night/55'}`}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className={`mt-5 max-w-4xl text-[.65rem] leading-5 ${isDark ? 'text-cloud/40' : 'text-night/40'}`}>
          Estimate only. Roof, shade, rates, and equipment affect actual results.
        </p>
      </div>
    </section>
  )
}
