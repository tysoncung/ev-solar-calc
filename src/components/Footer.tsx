import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Newsletter signup */}
        <div className="card mb-8 text-center">
          <h3 className="text-lg font-semibold mb-2">📬 Stay Updated</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">Get notified when battery prices drop or new rebates are announced.</p>
          <form className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="your@email.com" className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-solar-500" />
            <button type="submit" className="btn-primary whitespace-nowrap">Subscribe</button>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-gray-600 dark:text-gray-400">
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">EV Solar Calc</h4>
            <p>Helping Australian solar + EV owners make smart battery decisions with real data and honest analysis.</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Pages</h4>
            <ul className="space-y-2">
              <li><Link href="/calculator" className="hover:text-solar-600">Battery Calculator</Link></li>
              <li><Link href="/blog" className="hover:text-solar-600">Blog</Link></li>
              <li><Link href="/about" className="hover:text-solar-600">About</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Disclaimer</h4>
            <p>Calculations are estimates only. Battery prices and electricity rates vary. Always get multiple quotes from licensed installers.</p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} EV Solar Calc. Built in Perth, Australia 🇦🇺
        </div>
      </div>
    </footer>
  )
}
