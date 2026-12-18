import PageHeader from '@/components/page-header'

const REASONS = [
  {
    title: 'Tømrarbakgrunn',
    description: 'Fagbrev og lang erfaring frå handverkarbransjen.',
  },
  {
    title: 'Éin leverandør',
    description: 'Handverk, utstyr og inspeksjon på ein stad.',
  },
  {
    title: 'Raskt tilbod',
    description: 'Rask respons — uforpliktande og gratis.',
  },
]

export default function WhyUs() {
  return (
    <div>
      <div className="mx-auto mb-10 w-full max-w-6xl px-4">
        <PageHeader label="kvifor oss" title="Trygt og ryddig" />
      </div>
      <ul className="grid grid-cols-1 divide-y border-y md:grid-cols-3 md:divide-x md:divide-y-0">
        {REASONS.map((reason, index) => (
          <li
            key={reason.title}
            className={`flex flex-col gap-4 px-6 py-12 md:px-12 md:py-16 ${
              index === 0 ? 'md:pl-[max(3rem,calc((100vw-72rem)/2+1rem))]' : ''
            }`}
          >
            <span className="font-heading text-sm font-semibold tabular-nums text-neutral-400">
              {String(index + 1).padStart(2, '0')}
            </span>
            <p className="card-title text-2xl">{reason.title}</p>
            <p className="card-subtitle max-w-xs leading-relaxed">
              {reason.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
