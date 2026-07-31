import type { HTMLAttributes, ReactNode } from 'react'

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  size?: 'default' | 'narrow' | 'wide'
}

export function Container({ children, className = '', size = 'default', ...props }: ContainerProps) {
  return <div className={`ui-container ui-container--${size} ${className}`} {...props}>{children}</div>
}
