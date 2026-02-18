import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SiteShell } from '@/components/site-shell'
import './globals.css'

const _geist = Geist({ subsets: ["latin", "cyrillic"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: 'Кирополь Фудс — Оптовая торговля сухофруктами и орехами',
    template: '%s | Кирополь Фудс',
  },
  description: 'КИРОПОЛЬ ФУДС — оптовая торговля консервированными овощами, фруктами и орехами. Москва. Выгодные условия и конкурентные цены.',
  keywords: ['сухофрукты оптом', 'курага оптом', 'орехи оптом', 'Кирополь Фудс', 'Москва'],
}

export const viewport: Viewport = {
  themeColor: '#2a6b3a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body className="font-sans antialiased">
        <SiteShell>{children}</SiteShell>
        <Analytics />
      </body>
    </html>
  )
}
