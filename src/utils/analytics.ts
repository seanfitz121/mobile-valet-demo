'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Google Analytics tracking
export function Analytics() {
  const pathname = usePathname()

  useEffect(() => {
    // Track page views
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('config', 'G-XXXXXXXXXX', {
        page_path: pathname,
      })
    }
  }, [pathname])

  return null
}

// Track form submissions
export function trackFormSubmission(formName: string) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'form_submit', {
      form_name: formName,
    })
  }
}

// Track CTA clicks
export function trackCTAClick(ctaName: string, location: string) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'cta_click', {
      cta_name: ctaName,
      location: location,
    })
  }
}

// Track phone calls
export function trackPhoneCall() {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'phone_call', {
      event_category: 'contact',
    })
  }
}

// Track WhatsApp clicks
export function trackWhatsAppClick() {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'whatsapp_click', {
      event_category: 'contact',
    })
  }
}

// Facebook Pixel tracking
export function trackFacebookEvent(eventName: string, parameters?: any) {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', eventName, parameters)
  }
}

declare global {
  interface Window {
    gtag: (...args: any[]) => void
    fbq: (...args: any[]) => void
  }
}

