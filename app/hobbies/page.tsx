import { SectionPage } from 'app/components/section-page'
import { pageMetadata } from 'app/lib/site'
export const metadata = pageMetadata('hobbies', '/hobbies', 'what swapnil botu enjoys away from work: soccer, health and fitness, gaming, building pcs, music, and long walks.')
export default function Page() { return <SectionPage current="hobbies" /> }
