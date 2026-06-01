import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CartSignal — Detect Why Customers Abandon Carts',
  description: 'Tracks user interactions to identify specific friction points causing cart abandonment. Actionable insights for e-commerce store owners.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="44e2508d-8246-4ed7-b687-9aebfc55e608"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
