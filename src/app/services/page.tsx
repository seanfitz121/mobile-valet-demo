import { ServicesIntro, ServiceDetails, AddOns, FullFAQ, ServicesCTA } from '@/components/ServicesPage'
import { services, siteSettings } from '@/data'

export const metadata = {
  title: 'Mobile Valeting Services & Pricing | Dublin Car Detailing',
  description: 'Professional mobile valeting services in Dublin. Basic wash, premium detail, and full valet packages. Competitive pricing with convenient at-location service.',
  keywords: 'mobile valeting services, car detailing Dublin, car wash pricing, mobile car service, valet packages',
  openGraph: {
    title: 'Mobile Valeting Services & Pricing | Dublin Car Detailing',
    description: 'Professional mobile valeting services in Dublin. Basic wash, premium detail, and full valet packages.',
    url: 'https://mobilevaletdublin.com/services',
  },
}

export default function ServicesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Mobile Valeting Services',
    description: 'Professional mobile car valeting services in Dublin',
    provider: {
      '@type': 'LocalBusiness',
      name: siteSettings.name,
      telephone: siteSettings.phone,
      email: siteSettings.email,
    },
    areaServed: {
      '@type': 'City',
      name: 'Dublin',
      addressCountry: 'IE'
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Mobile Valeting Services',
      itemListElement: services.map(service => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.summary
        },
        price: service.fromPrice,
        priceCurrency: 'EUR'
      }))
    }
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: services.flatMap(service => 
      service.faqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    )
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ServicesIntro />
      <ServiceDetails />
      <AddOns />
      <FullFAQ />
      <ServicesCTA />
    </>
  )
}

