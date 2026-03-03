'use client'

import { useState, useMemo } from 'react'

const BATTERY_OPTIONS = [5, 10, 13, 16, 20]

interface Results {
  usableBattery: number
  dailySavings: number
  annualSavings: number
  paybackYears: number
  roi: number
  recommendation: string
  recommendationColor: string
}

export default function CalculatorPage() {
  const [solarSize, setSolarSize] = useState(6.6)
  const [dailyExport, setDailyExport] = useState(25)
  const [exportRate, setExportRate] = useState(7.135)
  const [buyRate, setBuyRate] = useState(30)
  const [evConsumption, setEvConsumption] = useState(15)
  const [batterySize, setBatterySize] = useState(16)
  const [batteryCost, setBatteryCost] = useState(12800)

  const results = useMemo<Results>(() => {
    const usableBattery = batterySize * 0.9 // 90% DoD
    // How much can we actually divert from export to battery?
    const divertable = Math.min(usableBattery, dailyExport)
    // Spread between buy and export rate (c/kWh)
    const spread = buyRate - exportRate
    const dailySavings = (divertable * spread) / 100
    const annualSavings = dailySavings * 365
    const paybackYears = batteryCost / annualSavings
    const roi = (annualSavings / batteryCost) * 100

    let recommendation: string
    let recommendationColor: string
    if (paybackYears <= 7) {
      recommendation = '🟢 Strong buy — payback within battery warranty period'
      recommendationColor = 'text-green-600'
    } else if (paybackYears <= 10) {
      recommendation = '🟡 Decent — payback around warranty period. Consider if prices drop.'
      recommendationColor = 'text-yellow-600'
    } else if (paybackYears <= 15) {
      recommendation = '🟠 Marginal — you might not break even before replacement. Wait for cheaper batteries.'
      recommendationColor = 'text-orange-600'
    } else {
      recommendation = '🔴 Not worth it yet — the maths doesn\'t stack up at current prices.'
      recommendationColor = 'text-red-600'
    }

    return { usableBattery, dailySavings, annualSavings, paybackYears, roi, recommendation, recommendationColor }
  }, [solarSize, dailyExport, exportRate, buyRate, evConsumption, batterySize, batteryCost])

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900 dark:text-white">
        🔋 Battery Payback Calculator
      </h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
        Enter your solar system details to see if a home battery makes financial sense.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="space-y-5">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Your Setup</h2>
          
          <InputField label="Solar system size (kW)" value={solarSize} onChange={setSolarSize} min={1} max={30} step={0.1} />
          <InputField label="Daily solar export (kWh)" value={dailyExport} onChange={setDailyExport} min={0} max={100} step={0.5} />
          <InputField label="Feed-in tariff (c/kWh)" value={exportRate} onChange={setExportRate} min={0} max={20} step={0.1} />
          <InputField label="Grid buy rate (c/kWh)" value={buyRate} onChange={setBuyRate} min={15} max={60} step={0.5} />
          <InputField label="Daily EV consumption (kWh)" value={evConsumption} onChange={setEvConsumption} min={0} max={80} step={0.5} />

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Battery size (kWh)
            </label>
            <div className="flex flex-wrap gap-2">
              {BATTERY_OPTIONS.map((size) => (
                <button
                  key={size}
                  onClick={() => setBatterySize(size)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    batterySize === size
                      ? 'bg-solar-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {size} kWh
                </button>
              ))}
            </div>
          </div>

          <InputField label="Battery cost (AUD $)" value={batteryCost} onChange={setBatteryCost} min={3000} max={30000} step={100} prefix="$" />
        </div>

        {/* Results */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Results</h2>
          <div className="card space-y-4">
            <ResultRow label="Usable battery capacity" value={`${results.usableBattery.toFixed(1)} kWh`} />
            <ResultRow label="Daily savings" value={`$${results.dailySavings.toFixed(2)}`} />
            <ResultRow label="Annual savings" value={`$${results.annualSavings.toFixed(0)}`} highlight />
            <ResultRow label="Payback period" value={`${results.paybackYears.toFixed(1)} years`} highlight />
            <ResultRow label="Return on investment" value={`${results.roi.toFixed(1)}%/yr`} />
            
            <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
              <p className={`font-semibold ${results.recommendationColor}`}>
                {results.recommendation}
              </p>
            </div>
          </div>

          {/* Affiliate CTA */}
          <div className="mt-6 card bg-solar-50 dark:bg-solar-900/20 border-solar-200 dark:border-solar-800">
            <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">Ready to get quotes?</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
              Compare prices from licensed battery installers in your area. Free, no obligation.
            </p>
            {/* AFFILIATE: Replace href with affiliate link */}
            <a href="#get-quotes" className="btn-primary w-full justify-center">
              ⚡ Get Battery Quotes →
            </a>
          </div>

          {/* ADSENSE: Insert ad unit here */}
          <div className="mt-6 ad-slot">📢 Ad space — Google AdSense</div>
        </div>
      </div>

      {/* Methodology */}
      <div className="mt-12 card">
        <h2 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">How We Calculate</h2>
        <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-sm">
          <li>• <strong>Usable capacity</strong> = Battery size × 90% (typical depth of discharge)</li>
          <li>• <strong>Daily divertable energy</strong> = min(usable battery, daily export)</li>
          <li>• <strong>Daily savings</strong> = divertable × (buy rate − export rate)</li>
          <li>• <strong>Payback</strong> = battery cost ÷ annual savings</li>
          <li>• Assumes consistent daily export and consumption year-round (actual will vary seasonally)</li>
          <li>• Does not include potential rebates, battery degradation, or time-of-use tariff optimisation</li>
        </ul>
      </div>
    </div>
  )
}

function InputField({ label, value, onChange, min, max, step, prefix }: {
  label: string; value: number; onChange: (v: number) => void
  min: number; max: number; step: number; prefix?: string
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
      <div className="relative">
        {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">{prefix}</span>}
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          min={min} max={max} step={step}
          className={`w-full rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 py-2 focus:outline-none focus:ring-2 focus:ring-solar-500 ${prefix ? 'pl-7 pr-4' : 'px-4'}`}
        />
      </div>
    </div>
  )
}

function ResultRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-gray-600 dark:text-gray-400">{label}</span>
      <span className={`font-semibold ${highlight ? 'text-solar-600 text-lg' : 'text-gray-900 dark:text-white'}`}>{value}</span>
    </div>
  )
}
