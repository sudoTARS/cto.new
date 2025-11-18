import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ShipBroker - Maritime Waitlist',
  description: 'Join the future of shipbroking. Sign up for early access to our innovative platform.',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#8b5cf6" />
      </head>
      <body className="bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
        <div className="particles-background" id="particles"></div>
        {children}
      </body>
    </html>
  )
}
