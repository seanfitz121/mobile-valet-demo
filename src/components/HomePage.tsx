'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, Star, CheckCircle, Phone, MessageCircle, Users, Clock, Award, Shield } from 'lucide-react'
import { services, testimonials, faqs, siteSettings } from '@/data'
import { AnimatedCounter } from './AnimatedCounter'

export function Hero() {
  return (
    <section className="relative animated-gradient text-white py-20 lg:py-32 overflow-hidden">
      {/* Particle Background */}
      <div className="absolute inset-0">
        <div className="particles">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 4 + 2}px`,
                height: `${Math.random() * 4 + 2}px`,
                animationDelay: `${Math.random() * 20}s`,
                animationDuration: `${Math.random() * 10 + 15}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="floating absolute top-20 left-10 w-16 h-16 bg-white/10 rounded-full blur-sm"></div>
        <div className="floating-delayed absolute top-40 right-20 w-12 h-12 bg-yellow-300/20 rounded-full blur-sm"></div>
        <div className="floating absolute bottom-40 left-1/4 w-20 h-20 bg-blue-300/10 rounded-full blur-sm"></div>
        <div className="floating-delayed absolute bottom-20 right-1/3 w-14 h-14 bg-white/15 rounded-full blur-sm"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 slide-in-up">
            Mobile Car Valeting in{' '}
            <span className="text-yellow-300 relative">
              Dublin
              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-300 to-yellow-500 rounded-lg blur opacity-30"></div>
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto slide-in-up" style={{ animationDelay: '0.2s' }}>
            We Come to You — Professional car detailing service at your location
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center slide-in-up" style={{ animationDelay: '0.4s' }}>
            <Link
              href="/contact"
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl btn-interactive glow flex items-center justify-center min-w-[200px] sm:min-w-[180px]"
            >
              <Phone className="h-5 w-5 mr-2" />
              Book a Valet
            </Link>
            <Link
              href="/services"
              className="border-2 border-white hover:bg-white hover:text-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 btn-interactive flex items-center justify-center min-w-[200px] sm:min-w-[180px]"
            >
              View Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ServiceHighlights() {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500 to-purple-600"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 slide-in-up">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto slide-in-up" style={{ animationDelay: '0.2s' }}>
            Professional mobile valeting services tailored to your needs
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 card-hover hover-lift glass relative overflow-hidden group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Card Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10">
                {/* Service Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <div className="text-white text-2xl font-bold">
                    {index + 1}
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 text-center">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-center">
                  {service.summary}
                </p>
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4 text-center">
                  From €{service.fromPrice}
                </div>
                <ul className="space-y-2 mb-6">
                  {service.inclusions.slice(0, 3).map((inclusion, idx) => (
                    <li key={idx} className="flex items-center text-gray-600 dark:text-gray-300">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-sm">{inclusion}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services#${service.slug}`}
                  className="block w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-center py-3 px-4 rounded-xl transition-all duration-300 hover:scale-105 btn-interactive"
                >
                  Learn More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Statistics() {
  const stats = [
    {
      icon: Users,
      number: 500,
      suffix: '+',
      label: 'Happy Customers',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Clock,
      number: 30,
      suffix: 'min',
      label: 'Average Service Time',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Award,
      number: 5,
      suffix: '★',
      label: 'Average Rating',
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      icon: Shield,
      number: 100,
      suffix: '%',
      label: 'Satisfaction Guarantee',
      color: 'from-purple-500 to-purple-600'
    }
  ]

  return (
    <section className="py-16 bg-white dark:bg-gray-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 slide-in-up">
            Trusted by <span className="gradient-text">Dublin</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto slide-in-up" style={{ animationDelay: '0.2s' }}>
            Numbers that speak for our quality and reliability
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center group hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-20 h-20 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <stat.icon className="h-8 w-8 text-white" />
              </div>
              <AnimatedCounter
                end={stat.number}
                suffix={stat.suffix}
                className="block mb-2"
              />
              <p className="text-gray-600 dark:text-gray-300 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function BeforeAfterSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const slides = [
    {
      before: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkJhc2ljIEJlZm9yZTwvdGV4dD4KPC9zdmc+',
      after: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkJhc2ljIEFmdGVyPC90ZXh0Pgo8L3N2Zz4=',
      caption: 'Basic Wash Transformation'
    },
    {
      before: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPlByZW1pdW0gQmVmb3JlPC90ZXh0Pgo8L3N2Zz4=',
      after: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPlByZW1pdW0gQWZ0ZXI8L3RleHQ+Cjwvc3ZnPg==',
      caption: 'Premium Detail Transformation'
    },
    {
      before: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkZ1bGwgQmVmb3JlPC90ZXh0Pgo8L3N2Zz4=',
      after: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkZ1bGwgQWZ0ZXI8L3RleHQ+Cjwvc3ZnPg==',
      caption: 'Full Valet Transformation'
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="py-16 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            See the Difference
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Before and after transformations from our mobile valeting service
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Before</h3>
              <div className="relative aspect-video bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
                <Image
                  src={slides[currentSlide].before}
                  alt={`Before: ${slides[currentSlide].caption}`}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">After</h3>
              <div className="relative aspect-video bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
                <Image
                  src={slides[currentSlide].after}
                  alt={`After: ${slides[currentSlide].caption}`}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-8">
            <p className="text-lg font-medium text-gray-900 dark:text-white">
              {slides[currentSlide].caption}
            </p>
          </div>

          <div className="flex justify-center mt-6 space-x-4">
            <button
              onClick={prevSlide}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex space-x-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentSlide
                      ? 'bg-blue-600'
                      : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
            <button
              onClick={nextSlide}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ProcessSteps() {
  const steps = [
    {
      number: '01',
      title: 'Book Online',
      description: 'Choose your service and schedule a convenient time',
      icon: '📱',
      color: 'from-blue-500 to-blue-600'
    },
    {
      number: '02',
      title: 'We Come to You',
      description: 'Our team arrives at your location with all equipment',
      icon: '🚗',
      color: 'from-green-500 to-green-600'
    },
    {
      number: '03',
      title: 'Professional Service',
      description: 'We provide expert valeting while you relax',
      icon: '✨',
      color: 'from-purple-500 to-purple-600'
    }
  ]

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 slide-in-up">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 slide-in-up" style={{ animationDelay: '0.2s' }}>
            Simple, convenient, and professional service
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 left-1/2 w-full h-0.5 bg-gradient-to-r from-blue-300 to-transparent transform -translate-y-1/2 z-0" 
                     style={{ left: `${(index + 1) * 33.33}%`, width: '33.33%' }}>
                </div>
              )}
              
              <div className="relative z-10">
                {/* Step Icon */}
                <div className={`w-24 h-24 bg-gradient-to-br ${step.color} rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg hover-lift`}>
                  <div className="text-4xl">{step.icon}</div>
                </div>
                
                {/* Step Number */}
                <div className="text-6xl font-bold text-gray-200 dark:text-gray-700 mb-4 group-hover:text-blue-300 transition-colors duration-300">
                  {step.number}
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Testimonials() {
  return (
    <section className="py-16 bg-white dark:bg-gray-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-pink-500 to-rose-600"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 slide-in-up">
            What Our <span className="gradient-text">Customers</span> Say
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 slide-in-up" style={{ animationDelay: '0.2s' }}>
            Real reviews from satisfied customers across Dublin
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-gray-50 dark:bg-gray-700 p-6 rounded-2xl hover-lift card-hover group relative overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 text-blue-200 dark:text-blue-800 text-4xl opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                &ldquo;
              </div>
              
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < testimonial.rating
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 mb-4 italic relative z-10">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              
              <div className="text-sm relative z-10">
                <p className="font-semibold text-gray-900 dark:text-white">
                  {testimonial.name}
                </p>
                {testimonial.location && (
                  <p className="text-gray-600 dark:text-gray-400">
                    {testimonial.location}
                  </p>
                )}
                {testimonial.service && (
                  <p className="text-blue-600 dark:text-blue-400 font-medium">
                    {testimonial.service}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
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
          {faqs.slice(0, 4).map((faq, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-sm"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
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

        <div className="text-center mt-8">
          <Link
            href="/services#faq"
            className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
          >
            View all FAQs →
          </Link>
        </div>
      </div>
    </section>
  )
}

export function CTA() {
  return (
    <section className="py-16 animated-gradient text-white relative overflow-hidden">
      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="floating absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-sm"></div>
        <div className="floating-delayed absolute top-20 right-20 w-16 h-16 bg-yellow-300/20 rounded-full blur-sm"></div>
        <div className="floating absolute bottom-20 left-1/3 w-24 h-24 bg-blue-300/10 rounded-full blur-sm"></div>
        <div className="floating-delayed absolute bottom-10 right-1/4 w-18 h-18 bg-white/15 rounded-full blur-sm"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 slide-in-up">
          Ready to Book Your <span className="text-yellow-300">Mobile Valet</span>?
        </h2>
        <p className="text-xl mb-8 text-blue-100 slide-in-up" style={{ animationDelay: '0.2s' }}>
          Get professional car valeting service at your location today
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center slide-in-up" style={{ animationDelay: '0.4s' }}>
          <Link
            href="/contact"
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl btn-interactive glow flex items-center justify-center min-w-[200px] sm:min-w-[180px]"
          >
            <Phone className="h-5 w-5 mr-2" />
            Book Now
          </Link>
          <a
            href={`https://wa.me/${siteSettings.whatsapp.replace(/\s/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-white hover:bg-white hover:text-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 btn-interactive flex items-center justify-center min-w-[200px] sm:min-w-[180px]"
          >
            <MessageCircle className="h-5 w-5 mr-2" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
