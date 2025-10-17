import { ContactHero, ContactOptions, BookingForm, BusinessInfo } from '@/components/ContactPage'
import { siteSettings } from '@/data'

export const metadata = {
  title: 'Book Mobile Valet Service | Contact Us | Dublin',
  description: 'Book your mobile valet service in Dublin. Call, WhatsApp, or fill out our booking form. Professional car valeting at your location.',
  keywords: 'book mobile valet, contact car valeting, Dublin valet booking, mobile car service contact',
  openGraph: {
    title: 'Book Mobile Valet Service | Contact Us | Dublin',
    description: 'Book your mobile valet service in Dublin. Call, WhatsApp, or fill out our booking form.',
    url: 'https://mobilevaletdublin.com/contact',
  },
}

export default function ContactPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: siteSettings.name,
    description: siteSettings.tagline,
    url: 'https://mobilevaletdublin.com',
    telephone: siteSettings.phone,
    email: siteSettings.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dublin',
      addressCountry: 'IE'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '53.3498',
      longitude: '-6.2603'
    },
    openingHours: [
      'Mo-Fr 08:00-18:00',
      'Sa-Su 09:00-17:00'
    ],
    serviceArea: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: '53.3498',
        longitude: '-6.2603'
      },
      geoRadius: '50000'
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: siteSettings.phone,
        contactType: 'customer service',
        availableLanguage: 'English'
      }
    ]
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactHero />
      <ContactOptions />
      <BookingForm />
      <BusinessInfo />
    </>
  )
}

