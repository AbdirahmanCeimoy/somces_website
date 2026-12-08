import { Link } from 'react-router-dom'

type Props = {
  variant?: 'light' | 'dark'
  size?: 'sm' | 'md' | 'lg'
}

export default function Logo({ variant = 'dark', size = 'md' }: Props) {
  const heights = { sm: 'h-10', md: 'h-16', lg: 'h-20' }[size]
  const src = variant === 'light' ? '/images/logo/logo.png' : '/images/logo/logo.jpeg'
  const filter = variant === 'light' ? 'brightness-0 invert' : ''

  return (
    <Link to="/" className="group inline-flex items-center">
      <img
        src={src}
        alt="SOMCES Company"
        className={`${heights} w-auto object-contain transition-transform group-hover:scale-105 ${filter}`}
        style={variant === 'dark' ? { mixBlendMode: 'multiply' } : undefined}
      />
    </Link>
  )
}
