import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { LayoutWrapper } from '@/components/LayoutWrapper'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Mobile Car Valeting in Dublin | We Come to You',
  description: 'Professional mobile car valeting service in Dublin. We come to your location for convenient car detailing, washing, and maintenance. Book online today!',
  keywords: 'mobile car valeting, car detailing Dublin, mobile car wash, car cleaning service, valet service',
  authors: [{ name: 'Mobile Valet Dublin' }],
  creator: 'Mobile Valet Dublin',
  publisher: 'Mobile Valet Dublin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://mobilevaletdublin.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Mobile Car Valeting in Dublin | We Come to You',
    description: 'Professional mobile car valeting service in Dublin. We come to your location for convenient car detailing, washing, and maintenance.',
    url: 'https://mobilevaletdublin.com',
    siteName: 'Mobile Valet Dublin',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Mobile Car Valeting Service in Dublin',
      },
    ],
    locale: 'en_IE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mobile Car Valeting in Dublin | We Come to You',
    description: 'Professional mobile car valeting service in Dublin. We come to your location for convenient car detailing, washing, and maintenance.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </ThemeProvider>
      </body>
    </html>
  )
}
