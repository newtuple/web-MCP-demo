import { createMetadata } from '@/lib/metadata'
import { getPageContent } from '@/lib/content'
import Image from 'next/image'
import Section from '@/components/ui/Section'
import AdaptiveSiteExperience from '@/components/webmcp/AdaptiveSiteExperience'

interface HomeContent {
  testimonials: {
    sectionTitle: string
    items: {
      quote: string
      name: string
      attribution: string
      image?: string
    }[]
  }
}

export const metadata = createMetadata({
  title: 'Build your agentic enterprise',
  description:
    'Newtuple designs, ships, and operates production-grade AI. Tell the site who you are and it rebuilds itself around your goals in real time.',
  path: '/',
})

export default function HomePage() {
  const { testimonials } = getPageContent<HomeContent>('home').data

  return (
    <>
      <AdaptiveSiteExperience />
      <Section className="bg-gray-50" id="testimonials">
        <h2 className="mb-10 text-center text-3xl font-semibold tracking-tight text-gray-900 md:text-4xl">
          {testimonials.sectionTitle}
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {testimonials.items.map(({ quote, name, attribution, image }) => (
            <figure key={attribution} className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <blockquote className="leading-relaxed text-gray-700">&ldquo;{quote}&rdquo;</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-gray-100 pt-4">
                {image && <Image src={image} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />}
                <div>
                  <p className="text-sm font-semibold text-gray-900">{name}</p>
                  <p className="text-sm text-gray-600">{attribution}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </>
  )
}
