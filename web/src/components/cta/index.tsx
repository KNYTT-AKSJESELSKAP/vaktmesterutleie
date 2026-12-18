import { PHONE_HREF } from '@/lib/contact'
import Link from 'next/link'
import { Button } from '../ui/button'

type Props = {
  subtitle: string
  title: string
  description: string
}
export default function CTA({ subtitle, title, description }: Props) {
  return (
    // -mb-24 slik at CTA-en går saumlaust over i footeren (som har mt-24).
    <section className="-mb-24 bg-black px-4 py-28 text-white md:py-36">
      <div className="mx-auto flex max-w-2xl flex-col gap-5 text-center">
        <p className="link-brand uppercase !text-neutral-500">{subtitle}</p>
        <h2 className="hero-title text-balance md:text-6xl">{title}</h2>
        <p className="text-lg leading-relaxed text-neutral-400">
          {description}
        </p>

        <div className="mt-4 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            asChild
            className="h-12 w-full bg-white px-6 text-black hover:bg-neutral-200 sm:w-auto"
          >
            <Link href="/kontakt">Send førespurnad</Link>
          </Button>
          <Button
            variant="outline"
            asChild
            className="h-12 w-full border-white/30 bg-transparent px-6 text-white hover:bg-white/10 hover:text-white sm:w-auto"
          >
            <Link href={PHONE_HREF}>Ring oss</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
