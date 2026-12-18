import PageBand from '@/components/page-header/band'
import Section from '@/components/wrapper/section'
import RentalCategoryCard from '@/features/utleige/components/utleige/rental-categories-card'
import { Metadata } from 'next'
export const metadata: Metadata = {
  title: 'Utleige',
  description:
    'Lei tilhengar, stillas, stigar og verktøy til gode prisar. Fleksible leigeavtalar og rask utlevering.',
}
export default function Page() {
  return (
    <Section className="flex flex-col gap-14 min-h-screen pb-40">
      <PageBand
        label="utleigekatalog"
        title="Lei utstyr enkelt og rimeleg"
        subtitle="Tilhengarar, stillas, stigar og verktøy til gode prisar. Hent sjølv eller avtal levering."
      />
      <Section constraint>
        <RentalCategoryCard />
      </Section>
    </Section>
  )
}
