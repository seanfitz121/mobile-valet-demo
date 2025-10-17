export interface SiteSettings {
  name: string
  tagline: string
  logo: string
  phone: string
  whatsapp: string
  email: string
  hours: {
    weekdays: string
    weekends: string
  }
  areas: string[]
  socials: {
    facebook?: string
    instagram?: string
    twitter?: string
    linkedin?: string
  }
  vat: string
  trackingIds: {
    googleAnalytics?: string
    facebookPixel?: string
  }
}

export interface Service {
  id: string
  title: string
  slug: string
  summary: string
  fromPrice: number
  inclusions: string[]
  images: string[]
  beforeAfter: {
    before: string
    after: string
    caption?: string
  }[]
  faqs: FAQ[]
}

export interface FAQ {
  question: string
  answer: string
}

export interface Testimonial {
  id: string
  name: string
  rating: number
  quote: string
  location?: string
  service?: string
}

export interface ContactInfo {
  mapUrl: string
  serviceAreaNote: string
  privacyText: string
}

export interface BookingFormData {
  name: string
  phone: string
  email: string
  location: string
  service: string
  notes: string
  consent: boolean
}

