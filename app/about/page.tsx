import { SectionPage } from 'app/components/section-page'
import { pageMetadata } from 'app/lib/site'
export const metadata = pageMetadata('about', '/about', 'get to know swapnil botu, a uc berkeley data science student, and how gaming and curiosity led him to machine learning.')
export default function Page() { return <SectionPage current="about" /> }
