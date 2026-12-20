import { Link } from 'react-router-dom'

type Props = {
  variant?: 'light' | 'dark'
  size?: 'sm' | 'md' | 'lg'
}

export default function Logo({ variant = 'dark', size = 'md' }: Props) {
  const heights = { sm: 'h-10', md: 'h-16', lg: 'h-20' }[size]
  const src = variant === 'light' ? '/images/logo/logo.png' : '/images/logo/logo.jpeg'
  const filter = variant === 'light' ? 'brightness-0 invert' : ''

  const textColor = variant === 'light' ? 'text-white' : 'text-brand-indigo'

  return (
    <Link to="/" className="group inline-flex items-center gap-3">
      <div className={`${heights} overflow-hidden`} style={{ width: size === 'sm' ? '2.2rem' : size === 'md' ? '2.4rem' : '3rem' }}>
        <img
          src={src}
          alt="SOMCES"
          className={`h-full w-auto max-w-none transition-transform group-hover:scale-105 ${filter}`}
          style={{ objectFit: 'cover', objectPosition: '0 center', ...(variant === 'dark' ? { mixBlendMode: 'multiply' } : {}) }}
        />
      </div>
      <div className={`hidden lg:block font-display text-[11px] font-semibold leading-tight ${textColor}`}>
        Somali Consulting &amp;<br />Engineering Services <span className="font-bold">(SOMCES)</span>
      </div>
    </Link>
  )
}
