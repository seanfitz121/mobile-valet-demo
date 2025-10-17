import { Hero, ServiceHighlights, Statistics, BeforeAfterSlider, ProcessSteps, Testimonials, FAQ, CTA } from '@/components/HomePage'
import { siteSettings } from '@/data'

export default function HomePage() {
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
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Mobile Valeting Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Basic Wash',
            description: 'Complete exterior wash and interior vacuum for everyday maintenance'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Premium Detail',
            description: 'Comprehensive interior and exterior detailing with paint protection'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Full Valet',
            description: 'Complete luxury valet service with ceramic coating and interior protection'
          }
        }
      ]
    }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <ServiceHighlights />
      <Statistics />
      <BeforeAfterSlider />
      <ProcessSteps />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  )
}

