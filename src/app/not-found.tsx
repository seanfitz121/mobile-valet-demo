import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: '404 - Page Not Found | Mobile Valet Dublin',
  description: 'The page you are looking for could not be found.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="max-w-md w-full text-center px-4">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-blue-600 dark:text-blue-400">404</h1>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-4 mb-2">
            Page Not Found
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Sorry, the page you are looking for could not be found.
          </p>
        </div>
        
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back Home
          </Link>
          
          <div className="text-sm text-gray-500 dark:text-gray-400">
            <p>Or try one of these pages:</p>
            <div className="mt-2 space-x-4">
              <Link href="/services" className="text-blue-600 dark:text-blue-400 hover:underline">
                Services
              </Link>
              <Link href="/contact" className="text-blue-600 dark:text-blue-400 hover:underline">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

