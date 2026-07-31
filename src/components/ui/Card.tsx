import type { HTMLAttributes, ReactNode } from 'react'

type CardProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode
  surface?: 'light' | 'dark' | 'glass'
}

export function Card({ children, className = '', surface = 'light', ...props }: CardProps) {
  return <article className={`ui-card ui-card--${surface} ${className}`} {...props}>{children}</article>
}
