import { ArrowUpRight, CarFront, Clock3, Route } from 'lucide-react'
import type { destinations } from '../data/site'

type Destination = (typeof destinations)[number]

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <article className={`destination-card destination-tone-${destination.tone}`}>
      <div className="destination-image" role="img" aria-label={`Scenic road trip to ${destination.name}`}>
        <span className="destination-sun" /><span className="destination-hill hill-back" /><span className="destination-hill hill-front" />
        <span className="destination-road" /><b>{destination.code}</b>
      </div>
      <div className="destination-content">
        <div className="destination-title"><h3>{destination.name}</h3><a href="#book" aria-label={`Plan a road trip to ${destination.name}`}><ArrowUpRight /></a></div>
        <dl>
          <div><dt><Route aria-hidden="true" />Distance</dt><dd>{destination.distance}</dd></div>
          <div><dt><CarFront aria-hidden="true" />Suggested car</dt><dd>{destination.vehicle}</dd></div>
          <div><dt><Clock3 aria-hidden="true" />Drive time</dt><dd>{destination.duration}</dd></div>
        </dl>
      </div>
    </article>
  )
}
