import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { StoreProvider } from '@/lib/store'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Mystic Rose — Gioielli e Creazioni Artigianali',
  description:
    'Mystic Rose: gioielli fatti a mano, personalizzazioni creative, tazze, maglie, bomboniere, resina, stampe, borse dipinte a mano, torte scenografiche e prodotti per capelli.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#8a3a5e',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="it" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased font-sans">
        <StoreProvider>{children}</StoreProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
