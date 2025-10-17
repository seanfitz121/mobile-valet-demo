import { SiteSettings, Service, Testimonial, ContactInfo } from '@/types'

export const siteSettings: SiteSettings = {
  name: 'Mobile Valet Dublin',
  tagline: 'Professional Mobile Car Valeting Service',
  logo: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkxvZ288L3RleHQ+Cjwvc3ZnPg==',
  phone: '+353 1 234 5678',
  whatsapp: '+353 1 234 5678',
  email: 'info@mobilevaletdublin.com',
  hours: {
    weekdays: 'Monday - Friday: 8:00 AM - 6:00 PM',
    weekends: 'Saturday - Sunday: 9:00 AM - 5:00 PM'
  },
  areas: [
    'Dublin City Centre',
    'Dublin 2',
    'Dublin 4',
    'Dublin 6',
    'Dublin 8',
    'Dublin 12',
    'Dublin 14',
    'Dublin 16',
    'Dublin 18',
    'Dublin 20',
    'Dublin 22',
    'Dublin 24'
  ],
  socials: {
    facebook: 'https://facebook.com/mobilevaletdublin',
    instagram: 'https://instagram.com/mobilevaletdublin',
    twitter: 'https://twitter.com/mobilevaletdublin'
  },
  vat: 'IE123456789',
  trackingIds: {
    googleAnalytics: 'G-XXXXXXXXXX',
    facebookPixel: '123456789012345'
  }
}

export const services: Service[] = [
  {
    id: 'basic-wash',
    title: 'Basic Wash',
    slug: 'basic-wash',
    summary: 'Complete exterior wash and interior vacuum for everyday maintenance',
    fromPrice: 25,
    inclusions: [
      'Exterior wash and rinse',
      'Wheel and tire cleaning',
      'Interior vacuum',
      'Dashboard wipe down',
      'Window cleaning',
      'Tire shine'
    ],
    images: [
      'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkJhc2ljIFdhc2g8L3RleHQ+Cjwvc3ZnPg==',
      'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkJhc2ljIFdhc2ggMjwvdGV4dD4KPC9zdmc+'
    ],
    beforeAfter: [
      {
        before: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkJlZm9yZTwvdGV4dD4KPC9zdmc+',
        after: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkFmdGVyPC90ZXh0Pgo8L3N2Zz4=',
        caption: 'Basic Wash Transformation'
      }
    ],
    faqs: [
      {
        question: 'How long does a basic wash take?',
        answer: 'A basic wash typically takes 30-45 minutes depending on the size of your vehicle.'
      },
      {
        question: 'What products do you use?',
        answer: 'We use professional-grade, eco-friendly products that are safe for your vehicle and the environment.'
      }
    ]
  },
  {
    id: 'premium-detail',
    title: 'Premium Detail',
    slug: 'premium-detail',
    summary: 'Comprehensive interior and exterior detailing with paint protection',
    fromPrice: 75,
    inclusions: [
      'Everything in Basic Wash',
      'Clay bar treatment',
      'Paint correction',
      'Leather conditioning',
      'Carpet deep clean',
      'Engine bay cleaning',
      'Paint protection wax'
    ],
    images: [
      'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPlByZW1pdW0gRGV0YWlsPC90ZXh0Pgo8L3N2Zz4=',
      'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPlByZW1pdW0gRGV0YWlsIDI8L3RleHQ+Cjwvc3ZnPg=='
    ],
    beforeAfter: [
      {
        before: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPlByZW1pdW0gQmVmb3JlPC90ZXh0Pgo8L3N2Zz4=',
        after: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPlByZW1pdW0gQWZ0ZXI8L3RleHQ+Cjwvc3ZnPg==',
        caption: 'Premium Detail Transformation'
      }
    ],
    faqs: [
      {
        question: 'How often should I get a premium detail?',
        answer: 'We recommend a premium detail every 3-6 months depending on your driving conditions and usage.'
      },
      {
        question: 'Does paint correction remove scratches?',
        answer: 'Paint correction can significantly reduce the appearance of light scratches and swirl marks, but deep scratches may require additional treatment.'
      }
    ]
  },
  {
    id: 'full-valet',
    title: 'Full Valet',
    slug: 'full-valet',
    summary: 'Complete luxury valet service with ceramic coating and interior protection',
    fromPrice: 150,
    inclusions: [
      'Everything in Premium Detail',
      'Ceramic coating application',
      'Interior fabric protection',
      'Headlight restoration',
      'Chrome polishing',
      'Trunk/boot deep clean',
      'Air freshener treatment'
    ],
    images: [
      'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkZ1bGwgVmFsZXQ8L3RleHQ+Cjwvc3ZnPg==',
      'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkZ1bGwgVmFsZXQgMjwvdGV4dD4KPC9zdmc+'
    ],
    beforeAfter: [
      {
        before: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkZ1bGwgQmVmb3JlPC90ZXh0Pgo8L3N2Zz4=',
        after: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkZ1bGwgQWZ0ZXI8L3RleHQ+Cjwvc3ZnPg==',
        caption: 'Full Valet Transformation'
      }
    ],
    faqs: [
      {
        question: 'How long does ceramic coating last?',
        answer: 'Our ceramic coating provides protection for 12-24 months depending on maintenance and driving conditions.'
      },
      {
        question: 'Can ceramic coating be applied to any vehicle?',
        answer: 'Yes, ceramic coating can be applied to any vehicle with a painted surface, including cars, SUVs, and motorcycles.'
      }
    ]
  }
]

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    name: 'Sarah Murphy',
    rating: 5,
    quote: 'Absolutely fantastic service! They came to my office and had my car looking brand new in under an hour. Highly recommend!',
    location: 'Dublin 2',
    service: 'Basic Wash'
  },
  {
    id: 'testimonial-2',
    name: 'Michael O\'Brien',
    rating: 5,
    quote: 'The premium detail service exceeded my expectations. My car has never looked this good, and the ceramic coating is amazing.',
    location: 'Dublin 4',
    service: 'Premium Detail'
  },
  {
    id: 'testimonial-3',
    name: 'Emma Kelly',
    rating: 5,
    quote: 'Professional, punctual, and the results speak for themselves. Will definitely be using their service again.',
    location: 'Dublin 6',
    service: 'Full Valet'
  },
  {
    id: 'testimonial-4',
    name: 'David Walsh',
    rating: 5,
    quote: 'Great value for money and incredibly convenient. They worked around my schedule and delivered excellent results.',
    location: 'Dublin 8',
    service: 'Basic Wash'
  }
]

export const contactInfo: ContactInfo = {
  mapUrl: 'https://maps.google.com/?q=Dublin,Ireland',
  serviceAreaNote: 'We service all areas within Dublin city and surrounding suburbs. Contact us to confirm availability in your area.',
  privacyText: 'We respect your privacy and will only use your information to provide our services and communicate with you about your booking.'
}

export const faqs = [
  {
    question: 'How far in advance should I book?',
    answer: 'We recommend booking at least 24-48 hours in advance, especially for weekends and peak times. However, we can often accommodate same-day bookings subject to availability.'
  },
  {
    question: 'Do you provide water and electricity?',
    answer: 'Yes, we bring our own water supply and power equipment, so we don\'t need access to your utilities. We\'re completely self-contained.'
  },
  {
    question: 'What if it rains on the day of my booking?',
    answer: 'We can work in light rain, but for safety reasons, we may need to reschedule during heavy rain or storms. We\'ll contact you to rearrange if needed.'
  },
  {
    question: 'Are your products safe for all vehicle types?',
    answer: 'Yes, we use professional-grade products that are safe for all vehicle types including cars, SUVs, motorcycles, and commercial vehicles.'
  },
  {
    question: 'Do you offer any guarantees?',
    answer: 'We guarantee your satisfaction with our service. If you\'re not happy with the results, we\'ll return to make it right at no additional cost.'
  },
  {
    question: 'Can I watch while you work?',
    answer: 'Absolutely! We\'re happy for you to watch our work. Many customers find it fascinating to see the transformation process.'
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept cash, card payments, and bank transfers. Payment is due upon completion of the service.'
  },
  {
    question: 'Do you offer corporate or fleet services?',
    answer: 'Yes, we provide special rates and scheduling for corporate clients and fleet services. Contact us to discuss your requirements.'
  }
]
