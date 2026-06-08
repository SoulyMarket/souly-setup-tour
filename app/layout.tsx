import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SOULY — Valorant Setup Tour',
  description:
    'Take a tour of SOULY\'s Valorant gaming setup. Gear, peripherals, full specs and desk tour from an Immortal player with 5,000+ hours.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Chakra+Petch:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Russo+One&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-val-bg text-val-white font-body antialiased">{children}</body>
    </html>
  )
}
