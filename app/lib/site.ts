import type { Metadata } from 'next'

// Change NEXT_PUBLIC_SITE_URL when the custom domain is ready.
const rawUrl = process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://swapnilbotu.vercel.app')
export const baseUrl = rawUrl.replace(/\/$/, '')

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
