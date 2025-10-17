import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | Mobile Valet Dublin',
  description: 'Privacy policy for Mobile Valet Dublin mobile car valeting service.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        Privacy Policy
      </h1>
      
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Last updated: January 1, 2024
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          Information We Collect
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          We collect information you provide directly to us, such as when you create an account, book a service, or contact us for support.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          How We Use Your Information
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          We use the information we collect to provide, maintain, and improve our services, process transactions, and communicate with you.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          Information Sharing
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          Data Security
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
          Contact Us
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          If you have any questions about this Privacy Policy, please contact us at{' '}
          <a href="mailto:info@mobilevaletdublin.com" className="text-blue-600 dark:text-blue-400 hover:underline">
            info@mobilevaletdublin.com
          </a>
        </p>
      </div>
    </div>
  )
}

