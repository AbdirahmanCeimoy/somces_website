import { Link } from 'react-router-dom'

type Props = {
  variant?: 'light' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  withText?: boolean
}

export default function Logo({ variant = 'dark', size = 'md', withText = true }: Props) {
  const sizes = {
    sm: { icon: 32, text: 'text-lg', sub: 'text-[8px]' },
    md: { icon: 40, text: 'text-xl', sub: 'text-[9px]' },
    lg: { icon: 56, text: 'text-3xl', sub: 'text-xs' },
  }[size]

  const textColor = variant === 'light' ? 'text-white' : 'text-ink'
  const subColor = variant === 'light' ? 'text-white/70' : 'text-ink-muted'

  return (
    <Link to="/" className="group inline-flex items-center gap-3">
      <svg
        width={sizes.icon}
        height={sizes.icon}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform group-hover:scale-105"
      >
        <defs>
          <linearGradient id="g-house" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4A3AAB" />
            <stop offset="1" stopColor="#3BC9D3" />
          </linearGradient>
        </defs>
        {/* House outline (arched roof) */}
        <path
          d="M12 30 L32 10 L52 30 L52 52 Q52 56 48 56 L16 56 Q12 56 12 52 Z"
          stroke="url(#g-house)"
          strokeWidth="3.5"
          fill="none"
          strokeLinejoin="round"
        />
        {/* Inner circle with S */}
        <circle cx="32" cy="36" r="12" fill="url(#g-house)" />
        <path
          d="M37 31 Q33 29 30 31 Q27 33 29.5 35.5 L34 37.5 Q36.5 39 34 41 Q31 43 27 41"
          stroke="white"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      {withText && (
        <div className="leading-none">
          <div className={`font-display font-bold ${sizes.text} ${textColor}`}>
            <span className="text-brand-indigo">Som</span>
            <span className="text-brand-cyan">ces</span>
          </div>
          <div className={`mt-1 font-semibold uppercase tracking-[0.25em] ${sizes.sub} ${subColor}`}>
            Engineering & Consultancy
          </div>
        </div>
      )}
    </Link>
  )
}
