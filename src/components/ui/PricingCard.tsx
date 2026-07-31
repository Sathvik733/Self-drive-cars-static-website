import { ArrowRight, Gauge, IndianRupee, ShieldCheck } from 'lucide-react'
import { Badge } from './Badge'
import { ButtonLink } from './Button'
import { Card } from './Card'

type PricingCardProps = {
  name: string
  eyebrow: string
  price: string
  dailyLimit: string
  extraKm: string
  deposit: string
  description: string
  featured?: boolean
}

export function PricingCard({ name, eyebrow, price, dailyLimit, extraKm, deposit, description, featured = false }: PricingCardProps) {
  return (
    <Card className={`ui-pricing-card${featured ? ' is-featured' : ''}`}>
      <div className="pricing-card-label">{featured ? <Badge>{eyebrow}</Badge> : <span>{eyebrow}</span>}</div>
      <h3>{name}</h3>
      <p>{description}</p>
      <div className="ui-price"><small>Starting at</small><strong>{price}</strong><span>/ day</span></div>
      <dl className="pricing-specs">
        <div><dt><Gauge aria-hidden="true" />Daily limit</dt><dd>{dailyLimit}</dd></div>
        <div><dt><IndianRupee aria-hidden="true" />Extra km cost</dt><dd>{extraKm}</dd></div>
        <div><dt><ShieldCheck aria-hidden="true" />Security deposit</dt><dd>{deposit}</dd></div>
      </dl>
      <ButtonLink href="#book" variant={featured ? 'gold' : 'navy'}>Book now <ArrowRight aria-hidden="true" /></ButtonLink>
    </Card>
  )
}
