import { notFound } from 'next/navigation'
import { BackLink } from 'app/components/keep-scroll'
import { CustomMDX } from 'app/components/mdx'
import { getHobbies } from 'app/lib/hobbies'
import { pageMetadata } from 'app/lib/site'

const descriptions: Record<string, string> = {
  soccer: 'swapnil botu’s soccer journey, from club and high school soccer to refereeing and berkeley im soccer.',
  fitness: 'swapnil botu on staying active, nutrition, and building a personalized berkeley meal planner.',
  gaming: 'how fifa mobile, minecraft, roblox, and other games sparked swapnil botu’s interest in technology and machine learning.',
  'building-pcs': 'swapnil botu’s experience refurbishing laptops, researching pc components, and building computers.',
  music: 'swapnil botu’s favorite artists, songs, and albums, from r&b and trap soul to hindi music.',
  'long-walks': 'swapnil botu’s walks, favorite places to wander, and selected strava activities.',
}

export async function generateStaticParams() {
  return getHobbies().map((hobby) => ({ slug: hobby.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const hobby = getHobbies().find((h) => h.slug === slug)
  return hobby ? pageMetadata(hobby.title, `/hobbies/${slug}`, descriptions[slug]) : {}
}

export default async function Hobby({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const hobby = getHobbies().find((h) => h.slug === slug)

  if (!hobby) {
    notFound()
  }

  return (
    <section>
      <BackLink href="/hobbies">← back</BackLink>
      <h1 className="post-title">{hobby.title}</h1>
      <article className="prose">
        {hobby.content && <CustomMDX source={hobby.content} />}
      </article>
    </section>
  )
}
