import type { Metadata } from 'next'

// Use the public custom domain for canonical URLs, including preview deployments.
export const baseUrl = 'https://swapnilbotu.com'

export const siteDescription =
  'swapnil botu is a uc berkeley data science student building useful products with applied machine learning, engineering, and data.'

export function pageMetadata(title: string, path: string, description: string): Metadata {
  const canonical = `${baseUrl}${path}`
  const fullTitle = path === '/' ? title : `${title} | swapnil botu`
  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: {
      title: fullTitle, description, url: canonical,
      siteName: 'swapnil botu', locale: 'en_US', type: 'website',
      images: [{ url: '/profile-photo.jpg', width: 1536, height: 1536, alt: 'swapnil botu looking through binoculars in a mountain landscape' }],
    },
    twitter: {
      card: 'summary', title: fullTitle, description,
      images: ['/profile-photo.jpg'],
    },
  }
}
