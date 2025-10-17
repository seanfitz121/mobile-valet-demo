'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, CheckCircle, Star, Phone, MessageCircle } from 'lucide-react'
import { services, faqs, siteSettings } from '@/data'

export function ServicesIntro() {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
          Services & Pricing
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Professional mobile valeting services tailored to your needs. All services include our convenience guarantee - we come to you!
        </p>
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <p className="text-blue-800 dark:text-blue-200 font-medium">
            💡 <strong>Convenience Note:</strong> All our services are performed at your location. We bring our own water, power, and equipment - no need to worry about access to utilities!
          </p>
        </div>
      </div>
    </section>
  )
}

export function ServiceDetails() {
  return (
    <section className="py-16 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {services.map((service, index) => (
            <div key={service.id} id={service.slug} className="scroll-mt-20">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                    {service.title}
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
                    {service.summary}
                  </p>
                  <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-6">
                    From €{service.fromPrice}
                  </div>
                  
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      What&apos;s Included:
                    </h3>
                    <ul className="space-y-3">
                      {service.inclusions.map((inclusion, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 dark:text-gray-300">{inclusion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      href="/contact"
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      Book This Service
                    </Link>
                    <a
                      href={`https://wa.me/${siteSettings.whatsapp.replace(/\s/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      WhatsApp Quote
                    </a>
                  </div>
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="grid grid-cols-2 gap-4">
                    {service.images.map((image, idx) => (
                      <div key={idx} className="relative aspect-square bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
                        <Image
                          src={image}
                          alt={`${service.title} service example ${idx + 1}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function AddOns() {
  const addOns = [
    {
      name: 'Engine Bay Cleaning',
      price: 15,
      description: 'Professional engine bay cleaning and degreasing'
    },
    {
      name: 'Headlight Restoration',
      price: 25,
      description: 'Restore cloudy or yellowed headlights to like-new condition'
    },
    {
      name: 'Leather Conditioning',
      price: 20,
      description: 'Deep conditioning treatment for leather seats'
    },
    {
      name: 'Paint Protection Wax',
      price: 30,
      description: 'High-quality wax application for enhanced protection'
    },
    {
      name: 'Interior Fabric Protection',
      price: 25,
      description: 'Protective treatment for fabric seats and carpets'
    },
    {
      name: 'Air Freshener Treatment',
      price: 10,
      description: 'Long-lasting air freshener application'
    }
  ]

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Add-On Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Enhance your service with these popular add-ons
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {addOns.map((addOn, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {addOn.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {addOn.description}
              </p>
              <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                €{addOn.price}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FullFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-16 bg-white dark:bg-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Everything you need to know about our mobile valeting service
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-50 dark:bg-gray-700 rounded-lg shadow-sm"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                aria-expanded={openIndex === index}
              >
                <span className="font-semibold text-gray-900 dark:text-white">
                  {faq.question}
                </span>
                <ChevronRight
                  className={`h-5 w-5 text-gray-500 transition-transform ${
                    openIndex === index ? 'rotate-90' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600 dark:text-gray-300">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ServicesCTA() {
  return (
    <section className="py-16 bg-blue-600 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Book Your Service?
        </h2>
        <p className="text-xl mb-8 text-blue-100">
          Choose from our range of professional mobile valeting services
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold transition-colors flex items-center justify-center"
          >
            <Phone className="h-5 w-5 mr-2" />
            Book Now
          </Link>
          <a
            href={`https://wa.me/${siteSettings.whatsapp.replace(/\s/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-white hover:bg-white hover:text-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors flex items-center justify-center"
          >
            <MessageCircle className="h-5 w-5 mr-2" />
            WhatsApp Quote
          </a>
        </div>
      </div>
    </section>
  )
}

