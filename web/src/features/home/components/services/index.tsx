import PageHeader from '@/components/page-header'
import ServicesCard from './card'

export default function Services() {
  return (
    <div>
      <div className="mx-auto mb-10 w-full max-w-6xl px-4">
        <PageHeader
          label="våre tenester"
          title="Alt du treng — éin leverandør"
          subtitle="Eit breitt spekter av tenester for privatpersonar og bedrifter."
        />
      </div>
      <ServicesCard />
    </div>
  )
}
