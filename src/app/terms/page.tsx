import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service | Mobile Valet Dublin',
  description: 'Terms of service for Mobile Valet Dublin mobile car valeting service.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        Terms of Service
      </h1>
      
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Last updated: January 1, 2024
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          Service Agreement
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          By booking our mobile valeting services, you agree to these terms and conditions.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          Booking and Cancellation
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Bookings must be made at least 24 hours in advance. Cancellations made less than 24 hours before the scheduled service may incur a cancellation fee.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          Service Terms
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          We provide professional mobile valeting services at your location. We bring all necessary equipment and supplies.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          Payment Terms
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Payment is due upon completion of service. We accept cash, card payments, and bank transfers.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          Liability
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          While we take every precaution, we are not liable for any damage to vehicles that may occur during our service.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          Contact Us
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          If you have any questions about these Terms of Service, please contact us at{' '}
          <a href="mailto:info@mobilevaletdublin.com" className="text-blue-600 dark:text-blue-400 hover:underline">
            info@mobilevaletdublin.com
          </a>
        </p>
      </div>
    </div>
  )
}

