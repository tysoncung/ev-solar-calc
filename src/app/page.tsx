import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Should You Get a Home Battery with Solar + EV? | EV Solar Calc',
  description: 'Free calculator for Australian solar + EV owners. Find out if a home battery is worth it based on your actual solar export, electricity rates, and EV usage.',
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-solar-50 to-emerald-50 dark:from-gray-900 dark:to-gray-800" />
        <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-block px-3 py-1 bg-solar-100 dark:bg-solar-900/30 text-solar-700 dark:text-solar-400 rounded-full text-sm font-medium mb-6">
              🇦🇺 Built for Australian homeowners
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight mb-6">
              Should you get a home battery if you have{' '}
              <span className="text-solar-600">solar + an EV</span>?
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              You&apos;re exporting cheap solar during the day and buying expensive grid power at night to charge your EV. 
              A battery could fix that — but is the payback worth it? Find out in 60 seconds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/calculator" className="btn-primary text-lg px-8 py-4">
                🔋 Calculate My Savings →
              </Link>
              <Link href="/blog/solar-ev-battery-australia" className="btn-secondary text-lg px-8 py-4">
                📖 Read My Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">The Solar + EV Problem</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card text-center">
            <div className="text-4xl mb-4">☀️</div>
            <h3 className="text-lg font-semibold mb-2">Your Solar Exports Cheap</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Most Aussie feed-in tariffs are just 5-10c/kWh. You&apos;re giving away power for peanuts during the day.
            </p>
          </div>
          <div className="card text-center">
            <div className="text-4xl mb-4">🔌</div>
            <h3 className="text-lg font-semibold mb-2">Your EV Charges Expensive</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Grid electricity costs 25-35c/kWh at night. That&apos;s 3-5x what you exported your solar for.
            </p>
          </div>
          <div className="card text-center">
            <div className="text-4xl mb-4">🔋</div>
            <h3 className="text-lg font-semibold mb-2">A Battery Bridges the Gap</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Store your solar, use it at night. But batteries cost $8,000-$18,000. Is the maths worth it?
            </p>
          </div>
        </div>
      </section>

      {/* Quick stats */}
      <section className="bg-solar-600 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold">7c</div>
              <div className="text-solar-200 mt-1">Avg export rate</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold">30c</div>
              <div className="text-solar-200 mt-1">Avg grid buy rate</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold">23c</div>
              <div className="text-solar-200 mt-1">Arbitrage per kWh</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold">8-12yr</div>
              <div className="text-solar-200 mt-1">Typical payback</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Ready to Run the Numbers?</h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          Enter your solar system details and get an instant estimate of battery payback period, annual savings, and ROI.
        </p>
        <Link href="/calculator" className="btn-primary text-lg px-8 py-4">
          🔋 Open the Calculator →
        </Link>
      </section>

      {/* Ad slot placeholder */}
      {/* ADSENSE: Insert ad unit here */}
      <div className="max-w-6xl mx-auto px-4 pb-8">
        <div className="ad-slot">📢 Ad space — Google AdSense</div>
      </div>
    </>
  )
}
