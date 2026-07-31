import type { LucideIcon } from 'lucide-react'
import { Card } from './Card'

type FeatureCardProps = {
  icon: LucideIcon
  title: string
  description: string
  index?: string
  theme?: 'light' | 'dark'
}

export function FeatureCard({ icon: Icon, title, description, index, theme = 'light' }: FeatureCardProps) {
  return (
    <Card className="ui-feature-card" surface={theme}>
      <div className="ui-feature-icon"><Icon aria-hidden="true" /></div>
      {index && <span className="ui-feature-index">{index}</span>}
      <h3>{title}</h3>
      <p>{description}</p>
    </Card>
  )
}
