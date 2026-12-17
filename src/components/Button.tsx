import type { AnchorHTMLAttributes } from 'react'

type Variant = 'amber' | 'ghost' | 'dark' | 'ghost-dark'
type Size = 'sm' | 'md' | 'lg'

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  size?: Size
}

export function Button({ variant = 'amber', size = 'md', className = '', ...rest }: Props) {
  return <a className={`btn btn--${variant} btn--${size} ${className}`} {...rest} />
}
