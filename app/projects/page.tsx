import { SectionPage } from 'app/components/section-page'
import { pageMetadata } from 'app/lib/site'
export const metadata = pageMetadata('projects', '/projects', 'explore swapnil botu’s applied machine learning, product, computer vision, and robotics projects.')
export default function Page() { return <SectionPage current="projects" /> }
