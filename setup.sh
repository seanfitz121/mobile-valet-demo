#!/bin/bash

# Mobile Valet Dublin Website Setup Script
# This script helps set up the development environment

echo "🚗 Setting up Mobile Valet Dublin Website..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js from https://nodejs.org/"
    echo "   After installation, run this script again."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm."
    exit 1
fi

echo "✅ Node.js and npm are installed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Create placeholder images directory
echo "🖼️  Setting up image directories..."
mkdir -p public/services
mkdir -p public/before-after

echo "✅ Image directories created"

# Create .env.local file
echo "⚙️  Creating environment file..."
cat > .env.local << EOF
# Mobile Valet Dublin Environment Variables
# Replace these with your actual values

# Google Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Facebook Pixel
NEXT_PUBLIC_FB_PIXEL_ID=123456789012345

# Site URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000
EOF

echo "✅ Environment file created (.env.local)"

# Run build test
echo "🔨 Testing build..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build test successful"
else
    echo "❌ Build test failed"
    exit 1
fi

echo ""
echo "🎉 Setup complete! You can now start the development server:"
echo "   npm run dev"
echo ""
echo "📝 Next steps:"
echo "   1. Replace placeholder images in public/ folder"
echo "   2. Update site settings in src/data/index.ts"
echo "   3. Configure analytics IDs in .env.local"
echo "   4. Customize content and styling as needed"
echo ""
echo "🌐 The website will be available at http://localhost:3000"

