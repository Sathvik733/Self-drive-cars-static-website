import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'gold' | 'navy' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

type SharedProps = {
  children: ReactNode
  className?: string
  variant?: Variant
  size?: Size
}

export function ButtonLink({
  children,
  className = '',
  variant = 'gold',
  size = 'md',
  ...props
}: SharedProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={`ui-button ui-button--${variant} ui-button--${size} ${className}`} {...props}>{children}</a>
}

export function Button({
  children,
  className = '',
  variant = 'gold',
  size = 'md',
  type = 'button',
  ...props
}: SharedProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`ui-button ui-button--${variant} ui-button--${size} ${className}`} type={type} {...props}>{children}</button>
}
