import { SectionPage } from 'app/components/section-page'
import { pageMetadata } from 'app/lib/site'
export const metadata = pageMetadata('courses', '/courses', 'swapnil botu’s uc berkeley data science coursework and selected prior computer science and engineering courses.')
export default function Page() { return <SectionPage current="courses" /> }
