import { client } from '@/sanity/client'
import { SERVICE_QUERY } from '@/sanity/queries'
import { Service } from '@/sanity/types'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

// Brukast når ingen tenester er lagt inn i Sanity enno.
const FALLBACK: Service[] = [
  {
    _id: 'vaktmeister',
    title: 'Vaktmeistertenester',
    description:
      'Vedlikehald, reparasjonar og småjobbar — utført av fagfolk med tømrarbakgrunn.',
    href: '/kontakt?tag=vaktmeistertenester',
  },
  {
    _id: 'utleige',
    title: 'Utstyrsutleige',
    description:
      'Tilhengarar, stillas, stigar og verktøy til gode prisar. Hent sjølv eller avtal levering.',
    href: '/utleige',
    cta: 'Sjå katalog',
  },
]

export default async function ServicesCard() {
  const data: Service[] = await client.fetch(SERVICE_QUERY)
  const services = data.length > 0 ? data : FALLBACK

  return (
    <ul
      className={`grid grid-cols-1 ${
        services.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
      }`}
    >
      {services.map((item, index) => {
        const dark = index === 0
        return (
          <li
            key={item._id}
            className={`group relative flex flex-col gap-5 px-6 py-16 transition-colors duration-150 md:px-12 md:py-24 ${
              dark
                ? 'bg-black text-white hover:bg-neutral-900 md:pl-[max(3rem,calc((100vw-72rem)/2+1rem))]'
                : 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200'
            }`}
          >
            <p className="card-title text-2xl md:text-3xl">{item.title}</p>
            <p
              className={`max-w-md leading-relaxed ${
                dark ? 'text-neutral-400' : 'text-neutral-600'
              }`}
            >
              {item.description}
            </p>
            <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold">
              {item.cta ??
                (item.href === '/utleige' ? 'Sjå katalog' : 'Be om tilbod')}
              <ArrowRight className="size-4 transition-transform duration-150 ease-out group-hover:translate-x-1" />
            </span>
            <Link
              className="absolute inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-500"
              href={item.href || '/kontakt'}
              aria-label={`Gå til ${item.title}`}
            />
          </li>
        )
      })}
    </ul>
  )
}
