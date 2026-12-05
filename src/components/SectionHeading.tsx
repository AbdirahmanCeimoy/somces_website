import type { ReactNode } from 'react'

type Props = {
  kicker?: string
  title: ReactNode
  subtitle?: ReactNode
  align?: 'left' | 'center'
  light?: boolean
}

export default function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'left',
  light = false,
}: Props) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left'
  return (
    <div className={`max-w-3xl ${alignCls}`}>
      {kicker && (
        <div className={align === 'center' ? 'flex justify-center' : ''}>
          <span className={light ? 'chip-cyan' : 'chip'}>{kicker}</span>
        </div>
      )}
      <h2 className={`heading-lg mt-4 ${light ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-white/70' : 'text-ink-muted'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
