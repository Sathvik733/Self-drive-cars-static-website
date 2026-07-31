import type { ReactNode } from 'react'

type SectionTitleProps = {
  eyebrow: string
  children: ReactNode
  description?: string
  theme?: 'light' | 'dark'
  align?: 'left' | 'center'
  className?: string
}

export function SectionTitle({ eyebrow, children, description, theme = 'light', align = 'left', className = '' }: SectionTitleProps) {
  return (
    <header className={`ui-section-title ui-section-title--${theme} ui-section-title--${align} ${className}`}>
      <p className="ui-eyebrow"><span>{eyebrow}</span><i /></p>
      <h2>{children}</h2>
      {description && <p className="ui-section-description">{description}</p>}
    </header>
  )
}
