import { cn } from '@/lib/utils'
import Container from '../wrapper/container'
type Props = {
  label?: string
  title: string
  subtitle?: string
  as?: 'h1' | 'p'
  className?: string
}
export default function PageHeader({
  label,
  title,
  subtitle,
  as: Title = 'p',
  className,
}: Props) {
  return (
    <Container className={cn('flex flex-col gap-2 mb-6', className)}>
      {label && <span className="link-brand uppercase">{label}</span>}
      <Title className="text-3xl title max-w-sm">{title}</Title>
      {subtitle && <p className="subtitle">{subtitle}</p>}
    </Container>
  )
}
