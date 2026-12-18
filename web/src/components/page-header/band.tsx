import PageHeader from '.'

type Props = {
  label?: string
  title: string
  subtitle?: string
  children?: React.ReactNode
}

// Overskrift øvst på undersider: same stil som seksjonsoverskriftene, utan
// bakgrunn og ramme.
export default function PageBand({ children, ...header }: Props) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 pt-16">
      <PageHeader as="h1" className="mb-0" {...header} />
      {children}
    </div>
  )
}
