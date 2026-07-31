import { ArrowUpRight, Fuel, Gauge, Users } from 'lucide-react'
import type { Vehicle } from '../data/site'
import { Badge } from './ui'

export function FleetCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <article className={`fleet-card tone-${vehicle.tone}`}>
      <div className="fleet-card-top">
        <span>{vehicle.category}</span>
        {vehicle.featured && <Badge>Most booked</Badge>}
      </div>
      <div className="mini-car" aria-hidden="true">
        <span className="mini-car-body" /><i className="wheel-left" /><i className="wheel-right" />
      </div>
      <div className="fleet-content">
        <h3>{vehicle.name}</h3>
        <div className="vehicle-specs">
          <span><Users /> {vehicle.seats} seats</span><span><Gauge /> {vehicle.transmission}</span><span><Fuel /> {vehicle.fuel}</span>
        </div>
        <div className="fleet-footer"><p>From <strong>{vehicle.price}</strong> <small>/ day</small></p><a href="#book" aria-label={`Book ${vehicle.name}`}><ArrowUpRight /></a></div>
      </div>
    </article>
  )
}
