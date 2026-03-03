import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ThemeProvider } from '@/components/ThemeProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'EV Solar Calc - Battery Calculator for Solar + EV Owners in Australia',
    template: '%s | EV Solar Calc',
  },
  description: 'Should you get a home battery if you have solar panels and an EV? Free calculator for Australian homeowners to estimate battery payback period and savings.',
  keywords: ['solar battery calculator', 'EV charging', 'home battery Australia', 'solar panel battery payback', 'electric vehicle solar'],
  authors: [{ name: 'Tyson Cung' }],
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: 'https://evsolar.calc.au',
    siteName: 'EV Solar Calc',
    title: 'EV Solar Calc - Battery Calculator for Solar + EV Owners',
    description: 'Free calculator for Australian solar + EV owners. Estimate battery payback period, annual savings, and ROI.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EV Solar Calc',
    description: 'Free battery payback calculator for Australian solar + EV owners',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
