import { SectionPage } from 'app/components/section-page'
import { pageMetadata, siteDescription } from 'app/lib/site'

export const metadata = pageMetadata('swapnil botu | uc berkeley data science', '/', siteDescription)

export default function Page() {
  return <SectionPage current="experience" />
}
