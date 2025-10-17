export function generatePlaceholderSVG(width: number, height: number, text: string = 'Image') {
  return `data:image/svg+xml;base64,${btoa(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#f3f4f6"/>
      <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="14" fill="#6b7280" text-anchor="middle" dy=".3em">${text}</text>
    </svg>
  `)}`
}

export const placeholderImages = {
  logo: generatePlaceholderSVG(200, 200, 'Logo'),
  service: generatePlaceholderSVG(400, 300, 'Service Image'),
  beforeAfter: generatePlaceholderSVG(600, 400, 'Before/After'),
  ogImage: generatePlaceholderSVG(1200, 630, 'Mobile Valet Dublin'),
}

