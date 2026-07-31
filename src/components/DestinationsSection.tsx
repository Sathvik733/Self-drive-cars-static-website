import { destinations } from '../data/site'
import { DestinationCard } from './DestinationCard'
import { Reveal } from './Reveal'
import { SectionTitle } from './ui'

export function DestinationsSection() {
  return (
    <section className="destinations-section section-pad" id="destinations" aria-labelledby="destinations-title">
      <Reveal>
        <SectionTitle
          eyebrow="Popular road trips"
          theme="dark"
          description="Six unforgettable routes. One reliable car, the people you choose, and complete freedom along the way."
        >
          <span id="destinations-title">Start here.<br /><em>Go somewhere remarkable.</em></span>
        </SectionTitle>
      </Reveal>
      <div className="destinations-grid">
        {destinations.map((destination, index) => (
          <Reveal key={destination.name} delay={index * .06}>
            <DestinationCard destination={destination} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
