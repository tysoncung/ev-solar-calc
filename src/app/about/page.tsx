import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description: 'About EV Solar Calc — built by a Perth software engineer with solar panels and an EV.',
}

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">About</h1>
      
      <div className="prose max-w-none">
        <p>
          G&apos;day! I&apos;m <strong>Tyson</strong>, a software engineer based in Perth, Western Australia. 
          I have solar panels on my roof and an electric vehicle in my garage — and I spend way too much 
          time staring at energy monitoring dashboards.
        </p>

        <h2>Why I Built This</h2>
        <p>
          When I started looking into home batteries, I found most online calculators were either too 
          simplistic (just solar, no EV consideration) or made by battery companies trying to sell me something. 
          I wanted an honest, transparent tool that uses real numbers — not marketing fluff.
        </p>
        <p>
          So I built one. The <Link href="/calculator" className="text-solar-600 hover:underline">Battery Payback Calculator</Link> uses 
          straightforward maths with no hidden assumptions. You can see exactly how the numbers are calculated.
        </p>

        <h2>My Setup</h2>
        <ul>
          <li><strong>Solar:</strong> 6.6kW panels, 5kW Goodwe inverter</li>
          <li><strong>EV:</strong> MG4 Long Range (51kWh battery)</li>
          <li><strong>Charger:</strong> 7kW AC on 3-phase</li>
          <li><strong>Daily driving:</strong> ~100km</li>
          <li><strong>Grid:</strong> 30c/kWh buy, 7.135c/kWh feed-in (Synergy, WA)</li>
        </ul>

        <h2>No BS Policy</h2>
        <p>
          This site contains affiliate links to battery installers and quote services. If you click one 
          and end up purchasing, I may earn a commission at no extra cost to you. This helps keep the 
          site running.
        </p>
        <p>
          That said, I will never recommend a product I wouldn&apos;t consider myself. If the numbers don&apos;t 
          stack up, I&apos;ll say so — even if it means fewer affiliate clicks. Check out my article on{' '}
          <Link href="/blog/solar-ev-battery-australia" className="text-solar-600 hover:underline">
            why I&apos;m not buying a battery yet
          </Link>{' '}
          for proof of that.
        </p>

        <h2>Get in Touch</h2>
        <p>
          Found a bug in the calculator? Have a question about your setup? Feel free to{' '}
          <a href="https://github.com/tysoncung/ev-solar-calc" className="text-solar-600 hover:underline">
            open an issue on GitHub
          </a>.
        </p>
      </div>
    </div>
  )
}
