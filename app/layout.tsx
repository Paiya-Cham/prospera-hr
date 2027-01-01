import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Sans_Thai, Prompt } from 'next/font/google'
import { LanguageProvider } from '@/lib/i18n/language-provider'
import './globals.css'

const plexThai = IBM_Plex_Sans_Thai({
  subsets: ['thai', 'latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-thai',
  display: 'swap',
})

const prompt = Prompt({
  subsets: ['thai', 'latin'],
  weight: ['500', '600', '700'],
  variable: '--font-prompt',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://prosperahrth.com'),
  title: 'PROSPERA HR | ที่ปรึกษา HR, GA, ISO และการบริหารความเสี่ยง ทั่วประเทศไทย',
  description:
    'PROSPERA HR ที่ปรึกษาธุรกิจแบบครบวงจร ระบบ HR, Payroll, Expat, GA & Safety, Kaizen, 5ส, ISO, Risk, BCP & Crisis Management ให้บริการออนไลน์และเข้าพบหน้างานทั่วประเทศไทย',
  keywords: ['HR consultant Thailand', 'ที่ปรึกษา HR', 'ISO', '5ส', 'BCP', 'Payroll', 'Work Permit', 'PROSPERA HR'],
  openGraph: {
    title: 'PROSPERA HR — People • Process • Growth',
    description: 'Complete HR, GA, ISO & Risk Management Solutions across Thailand.',
    url: 'https://prosperahrth.com',
    siteName: 'PROSPERA HR',
    images: ['/images/prospera-cover.jpg'],
    locale: 'th_TH',
    type: 'website',
  },
  icons: {
    icon: '/images/prospera-logo.png',
    apple: '/images/prospera-logo.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0B3B59',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="th" className={`${plexThai.variable} ${prompt.variable} bg-background scroll-smooth`}>
      <body className="font-sans antialiased">
        <LanguageProvider>{children}</LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
