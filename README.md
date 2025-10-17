# Mobile Valet Dublin Website

A professional mobile car valeting website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design**: Mobile-first approach with modern, professional styling
- **Dark/Light Theme**: Toggleable theme with localStorage persistence
- **SEO Optimized**: Complete SEO implementation with JSON-LD schemas
- **Accessibility**: WCAG 2.2 AA compliant with proper focus states and keyboard navigation
- **Performance**: Optimized for Core Web Vitals
- **Analytics**: Google Analytics and Facebook Pixel integration
- **Contact Forms**: Functional booking form with validation

## Pages

- **Home**: Hero section, service highlights, before/after slider, process steps, testimonials, FAQ
- **Services**: Detailed service information, pricing, add-ons, full FAQ
- **Contact**: Booking form, contact options, business hours, service area map
- **Legal**: Privacy Policy and Terms of Service
- **404**: Custom not found page

## Setup Instructions

### Prerequisites

1. **Install Node.js**: Download and install Node.js from [nodejs.org](https://nodejs.org/)
2. **Install npm**: npm comes with Node.js, but you can verify with `npm --version`

### Installation

1. **Navigate to project directory**:
   ```bash
   cd mobile-valet-website
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and visit `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

## Configuration

### Site Settings

Edit `src/data/index.ts` to customize:
- Business name and contact information
- Service areas
- Social media links
- Tracking IDs
- Service packages and pricing

### Analytics Setup

1. **Google Analytics**:
   - Replace `G-XXXXXXXXXX` in `src/app/analytics.tsx` with your GA4 measurement ID
   - Update tracking ID in `src/data/index.ts`

2. **Facebook Pixel**:
   - Replace `123456789012345` in `src/app/analytics.tsx` with your pixel ID
   - Update pixel ID in `src/data/index.ts`

### Images

Replace placeholder images in the `public` folder:
- `/logo.png` - Company logo
- `/og-image.jpg` - Open Graph image (1200x630px)
- `/services/` - Service images
- `/before-after/` - Before/after transformation images

## Customization

### Colors and Styling

The color scheme is defined in `tailwind.config.ts`:
- Light theme: `#F5F7FA` background, `#0F172A` text, `#2563EB` accent
- Dark theme: `#0B1220` background, `#E5E7EB` text, `#3B82F6` accent

### Content Updates

1. **Services**: Edit `services` array in `src/data/index.ts`
2. **Testimonials**: Update `testimonials` array
3. **FAQs**: Modify `faqs` array
4. **Contact Info**: Update `contactInfo` object

### Form Handling

The contact form in `src/components/ContactPage.tsx` currently simulates form submission. To connect to a real backend:

1. Replace the `handleSubmit` function with actual API calls
2. Add form validation and error handling
3. Implement email notifications or CRM integration

## SEO Features

- **Meta Tags**: Optimized titles, descriptions, and Open Graph tags
- **JSON-LD**: Structured data for LocalBusiness, Service, and FAQPage
- **Sitemap**: Auto-generated sitemap at `/sitemap.xml`
- **Robots.txt**: Search engine directives at `/robots.txt`
- **Canonical URLs**: Proper canonical tag implementation

## Performance Optimizations

- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Automatic code splitting by Next.js
- **CSS Optimization**: Tailwind CSS purging for minimal bundle size
- **Font Optimization**: Google Fonts with display=swap

## Accessibility Features

- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Color Contrast**: WCAG AA compliant color combinations
- **Focus Management**: Visible focus indicators
- **Alt Text**: Descriptive alt text for all images

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is proprietary software. All rights reserved.

## Support

For technical support or customization requests, contact:
- Email: info@mobilevaletdublin.com
- Phone: +353 1 234 5678

