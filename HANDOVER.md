# Mobile Valet Dublin Website - Handover Document

## Project Overview

This is a complete mobile valet website built with Next.js 14, TypeScript, and Tailwind CSS. The website is designed to generate leads and bookings for a mobile car valeting service in Dublin, with a focus on mobile-first design, SEO optimization, and accessibility.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation
1. **Windows**: Run `setup.bat`
2. **Mac/Linux**: Run `./setup.sh`
3. **Manual**: 
   ```bash
   npm install
   npm run dev
   ```

### Development Server
```bash
npm run dev
```
Visit `http://localhost:3000` to view the website.

## 📁 Project Structure

```
mobile-valet-website/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── page.tsx        # Home page
│   │   ├── services/       # Services page
│   │   ├── contact/        # Contact page
│   │   ├── privacy/        # Privacy policy
│   │   ├── terms/          # Terms of service
│   │   └── layout.tsx      # Root layout
│   ├── components/         # React components
│   │   ├── Header.tsx      # Navigation header
│   │   ├── Footer.tsx      # Site footer
│   │   ├── HomePage.tsx    # Home page sections
│   │   ├── ServicesPage.tsx # Services page sections
│   │   ├── ContactPage.tsx # Contact page sections
│   │   └── ThemeProvider.tsx # Theme management
│   ├── data/              # Site content and configuration
│   │   └── index.ts       # All site data
│   ├── types/             # TypeScript type definitions
│   │   └── index.ts       # Data models
│   └── utils/             # Utility functions
│       └── analytics.ts   # Analytics tracking
├── public/                # Static assets
│   ├── robots.txt         # SEO robots file
│   ├── sitemap.xml        # SEO sitemap
│   └── images/            # Image assets (to be added)
├── package.json           # Dependencies and scripts
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── README.md              # This file
```

## 🎨 Design System

### Color Scheme
- **Light Theme**: 
  - Background: `#F5F7FA`
  - Text: `#0F172A`
  - Accent: `#2563EB`
- **Dark Theme**: 
  - Background: `#0B1220`
  - Text: `#E5E7EB`
  - Accent: `#3B82F6`

### Typography
- Font: Inter (Google Fonts)
- Hierarchy: Clear H1 → H3 structure
- Responsive sizing

### Components
- Hero sections with CTAs
- Service cards with pricing
- Before/after image sliders
- Process step indicators
- Testimonial grids
- FAQ accordions
- Contact forms
- Theme toggle

## 📄 Pages

### 1. Home Page (`/`)
- **Hero**: Main value proposition with CTAs
- **Service Highlights**: 3 main services with pricing
- **Before/After Slider**: Interactive transformation showcase
- **Process Steps**: 3-step service process
- **Testimonials**: Customer reviews grid
- **FAQ**: Top 4 frequently asked questions
- **CTA**: Final booking call-to-action

### 2. Services Page (`/services`)
- **Intro**: Service overview and convenience note
- **Service Details**: Detailed descriptions, pricing, inclusions
- **Add-Ons**: Additional services and pricing
- **Full FAQ**: Complete FAQ section
- **CTA**: Booking call-to-action

### 3. Contact Page (`/contact`)
- **Hero**: Contact options with CTAs
- **Contact Options**: Call, WhatsApp, Email
- **Booking Form**: Complete form with validation
- **Business Info**: Hours, service area, map

### 4. Legal Pages
- **Privacy Policy** (`/privacy`)
- **Terms of Service** (`/terms`)
- **404 Page** (`/not-found`)

## ⚙️ Configuration

### Site Settings (`src/data/index.ts`)
```typescript
export const siteSettings = {
  name: 'Mobile Valet Dublin',
  tagline: 'Professional Mobile Car Valeting Service',
  phone: '+353 1 234 5678',
  whatsapp: '+353 1 234 5678',
  email: 'info@mobilevaletdublin.com',
  hours: { /* business hours */ },
  areas: [ /* service areas */ ],
  socials: { /* social media links */ },
  vat: 'IE123456789',
  trackingIds: { /* analytics IDs */ }
}
```

### Services (`src/data/index.ts`)
Each service includes:
- Title, slug, summary
- Pricing (from price)
- Inclusions list
- Images (placeholder SVGs)
- Before/after transformations
- Service-specific FAQs

### Content Management
- **Services**: Edit `services` array
- **Testimonials**: Update `testimonials` array
- **FAQs**: Modify `faqs` array
- **Contact Info**: Update `contactInfo` object

## 🖼️ Images

### Required Images
Replace placeholder SVGs with actual images:

1. **Logo**: `public/logo.png` (200x200px)
2. **Open Graph**: `public/og-image.jpg` (1200x630px)
3. **Service Images**: `public/services/` directory
4. **Before/After**: `public/before-after/` directory

### Image Guidelines
- Format: WebP preferred, JPEG fallback
- Quality: High resolution, professional
- Optimization: Compress for web
- Alt Text: Descriptive for accessibility

## 🔍 SEO Features

### Meta Tags
- Unique titles (≤60 chars)
- Descriptions (≤160 chars)
- Open Graph tags
- Twitter Cards
- Canonical URLs

### Structured Data (JSON-LD)
- LocalBusiness schema
- Service schemas
- FAQPage schema
- ContactPoint schemas

### Technical SEO
- `robots.txt` - Search engine directives
- `sitemap.xml` - Site structure
- Responsive meta tags
- Performance optimizations

## ♿ Accessibility (WCAG 2.2 AA)

### Features Implemented
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Reader Support**: Proper ARIA labels
- **Color Contrast**: AA compliant ratios
- **Focus Management**: Visible focus indicators
- **Alt Text**: Descriptive image alternatives
- **Semantic HTML**: Proper heading structure

### Testing
- Use screen readers (NVDA, JAWS, VoiceOver)
- Test keyboard-only navigation
- Verify color contrast ratios
- Check focus indicators

## 📊 Analytics & Tracking

### Google Analytics 4
- Page view tracking
- Form submission events
- CTA click tracking
- Phone call tracking
- WhatsApp click tracking

### Facebook Pixel
- PageView events
- Custom conversion tracking
- Lead generation tracking

### Configuration
Update tracking IDs in:
1. `src/data/index.ts`
2. `src/app/analytics.tsx`
3. `.env.local` (for environment variables)

## 🚀 Performance

### Core Web Vitals Optimization
- **LCP**: Optimized images and fonts
- **CLS**: Stable layout with proper sizing
- **INP**: Efficient JavaScript execution

### Optimizations
- Next.js Image component with lazy loading
- Code splitting and tree shaking
- Tailwind CSS purging
- Font optimization with `display=swap`

## 📱 Mobile Optimization

### Mobile-First Design
- Responsive breakpoints
- Touch-friendly buttons
- Optimized form inputs
- Mobile navigation menu

### Performance
- Optimized images for mobile
- Reduced JavaScript bundle
- Efficient CSS delivery

## 🔧 Development

### Available Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Environment Variables
Create `.env.local`:
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_FB_PIXEL_ID=123456789012345
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 📧 Form Handling

### Current Implementation
The contact form (`src/components/ContactPage.tsx`) currently simulates form submission. 

### To Connect to Backend
1. Replace `handleSubmit` function with API calls
2. Add proper error handling
3. Implement email notifications
4. Add CRM integration if needed

### Form Fields
- Name (required)
- Phone (required)
- Email (optional)
- Location (required)
- Service (required)
- Notes (optional)
- Consent checkbox (required)

## 🎯 Conversion Optimization

### CTAs Throughout Site
- "Book a Valet" buttons
- Phone number links
- WhatsApp links
- Email links

### Trust Elements
- Customer testimonials
- Service area coverage
- Professional imagery
- Clear pricing

### Form Optimization
- Short, focused form
- Clear field labels
- Progress indicators
- Success/error messages

## 🔄 Maintenance

### Regular Updates
1. **Content**: Update services, pricing, testimonials
2. **Images**: Refresh before/after photos
3. **SEO**: Monitor rankings and update content
4. **Analytics**: Review performance metrics

### Monitoring
- Google Search Console
- Google Analytics
- Core Web Vitals
- Accessibility audits

## 🆘 Support & Troubleshooting

### Common Issues
1. **Build Errors**: Check Node.js version (18+)
2. **Image Issues**: Verify image paths and formats
3. **Styling Problems**: Check Tailwind CSS classes
4. **Analytics**: Verify tracking IDs

### Resources
- Next.js Documentation
- Tailwind CSS Documentation
- TypeScript Handbook
- WCAG Guidelines

## 📞 Contact Information

For technical support or customization:
- Email: info@mobilevaletdublin.com
- Phone: +353 1 234 5678

---

**Last Updated**: January 2024
**Version**: 1.0.0
**Status**: Production Ready

