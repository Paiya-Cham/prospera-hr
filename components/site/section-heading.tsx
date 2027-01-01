import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  id: string
  eyebrow: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
}

export function SectionHeading({ id, eyebrow, title, subtitle, align = 'left', tone = 'light' }: SectionHeadingProps) {
  const dark = tone === 'dark'
  return (
    <div className={cn('flex flex-col gap-3', align === 'center' && 'items-center text-center')}>
      <p className="flex items-center gap-3 text-sm font-semibold tracking-wider text-gold uppercase">
        <span className="h-px w-8 bg-gold" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          'max-w-3xl text-balance text-3xl font-semibold leading-snug md:text-4xl',
          dark ? 'text-on-dark' : 'text-navy',
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={cn('max-w-2xl text-pretty leading-relaxed', dark ? 'text-on-dark-muted' : 'text-muted-foreground')}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
