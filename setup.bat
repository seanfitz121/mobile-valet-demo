@echo off
REM Mobile Valet Dublin Website Setup Script for Windows
REM This script helps set up the development environment

echo 🚗 Setting up Mobile Valet Dublin Website...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js from https://nodejs.org/
    echo    After installation, run this script again.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm.
    pause
    exit /b 1
)

echo ✅ Node.js and npm are installed

REM Install dependencies
echo 📦 Installing dependencies...
npm install

if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully

REM Create placeholder images directory
echo 🖼️  Setting up image directories...
if not exist "public\services" mkdir "public\services"
if not exist "public\before-after" mkdir "public\before-after"

echo ✅ Image directories created

REM Create .env.local file
echo ⚙️  Creating environment file...
(
echo # Mobile Valet Dublin Environment Variables
echo # Replace these with your actual values
echo.
echo # Google Analytics
echo NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
echo.
echo # Facebook Pixel
echo NEXT_PUBLIC_FB_PIXEL_ID=123456789012345
echo.
echo # Site URL
echo NEXT_PUBLIC_SITE_URL=http://localhost:3000
) > .env.local

echo ✅ Environment file created (.env.local)

REM Run build test
echo 🔨 Testing build...
npm run build

if %errorlevel% neq 0 (
    echo ❌ Build test failed
    pause
    exit /b 1
)

echo ✅ Build test successful

echo.
echo 🎉 Setup complete! You can now start the development server:
echo    npm run dev
echo.
echo 📝 Next steps:
echo    1. Replace placeholder images in public/ folder
echo    2. Update site settings in src/data/index.ts
echo    3. Configure analytics IDs in .env.local
echo    4. Customize content and styling as needed
echo.
echo 🌐 The website will be available at http://localhost:3000

pause

