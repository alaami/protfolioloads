import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL('https://www.loadstartech.com'),
  title: {
    default: 'Loadstar Tech — Thoughtful digital products, built to last',
    template: '%s — Loadstar Tech',
  },
  description:
    'Independent full-stack web and mobile development for teams building useful digital products. Based in Ontario, Canada.',
  applicationName: 'Loadstar Tech',
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    siteName: 'Loadstar Tech',
    title: 'Loadstar Tech — Thoughtful digital products, built to last',
    description:
      'Independent full-stack web and mobile development for teams building useful digital products.',
    images: ['/images/business-home.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Loadstar Tech — Thoughtful digital products, built to last',
    description:
      'Independent full-stack web and mobile development for teams building useful digital products.',
    images: ['/images/business-home.png'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f6f8f7',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className="bg-background" data-scroll-behavior="smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans`}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}
