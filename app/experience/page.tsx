import { SectionPage } from 'app/components/section-page'
import { pageMetadata, siteDescription } from 'app/lib/site'

export const metadata = {
  ...pageMetadata('swapnil botu', '/', siteDescription),
  title: 'experience',
}

export default function Page() {
  return <SectionPage current="experience" />
}
