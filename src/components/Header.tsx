'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useTheme } from './ThemeProvider'

export function Header() {
  const { theme, toggle } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-solar-600">
          <span className="text-2xl">☀️⚡</span>
          <span>EV Solar Calc</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/calculator" className="text-gray-600 dark:text-gray-300 hover:text-solar-600 transition-colors font-medium">Calculator</Link>
          <Link href="/blog" className="text-gray-600 dark:text-gray-300 hover:text-solar-600 transition-colors font-medium">Blog</Link>
          <Link href="/about" className="text-gray-600 dark:text-gray-300 hover:text-solar-600 transition-colors font-medium">About</Link>
          <button onClick={toggle} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" aria-label="Toggle theme">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>

        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2" aria-label="Menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-4 space-y-3">
          <Link href="/calculator" onClick={() => setMobileOpen(false)} className="block text-gray-600 dark:text-gray-300 hover:text-solar-600 font-medium">Calculator</Link>
          <Link href="/blog" onClick={() => setMobileOpen(false)} className="block text-gray-600 dark:text-gray-300 hover:text-solar-600 font-medium">Blog</Link>
          <Link href="/about" onClick={() => setMobileOpen(false)} className="block text-gray-600 dark:text-gray-300 hover:text-solar-600 font-medium">About</Link>
          <button onClick={toggle} className="text-gray-600 dark:text-gray-300">
            {theme === 'light' ? '🌙 Dark mode' : '☀️ Light mode'}
          </button>
        </div>
      )}
    </header>
  )
}
