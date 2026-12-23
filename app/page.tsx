import { SectionPage } from 'app/components/section-page'
import { baseUrl, pageMetadata, siteDescription } from 'app/lib/site'

export const metadata = pageMetadata('swapnil botu | uc berkeley data science', '/', siteDescription)

// Recruiters land on experience rather than a blog or an empty splash page.
export default function Page() {
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: baseUrl,
    mainEntity: {
      '@type': 'Person',
      name: 'Swapnil Botu',
      url: baseUrl,
      image: `${baseUrl}/profile-photo.jpg`,
      description: siteDescription,
      affiliation: { '@type': 'CollegeOrUniversity', name: 'University of California, Berkeley' },
      sameAs: ['https://github.com/swapnilbotu', 'https://www.linkedin.com/in/swapnilbotu/'],
    },
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, '\\u003c') }} />
      <SectionPage current="experience" />
    </>
  )
}
