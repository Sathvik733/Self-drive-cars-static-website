import { benefits } from '../data/site'
import { Reveal } from './Reveal'
import { FeatureCard, SectionTitle } from './ui'

export function WhyChooseSection() {
  return (
    <section className="why-choose-section section-pad" id="why-us" aria-labelledby="why-title">
      <div className="why-choose-glow" aria-hidden="true" />
      <Reveal>
        <SectionTitle
          eyebrow="The Tirumala advantage"
          theme="dark"
          description="Everything you need for a confident rental, delivered with the care and polish of a premium travel service."
        >
          <span id="why-title">Why drivers choose<br /><em>Tirumala.</em></span>
        </SectionTitle>
      </Reveal>
      <div className="why-feature-grid">
        {benefits.map((benefit, index) => (
          <Reveal key={benefit.title} delay={index * .06}>
            <FeatureCard
              icon={benefit.icon}
              index={`0${index + 1}`}
              title={benefit.title}
              description={benefit.text}
              theme="dark"
            />
          </Reveal>
        ))}
      </div>
      <Reveal className="why-reassurance" delay={.16}>
        <span>2,500+ journeys completed</span><i /><span>4.9 average guest rating</span><i /><span>Local support in Tirupati</span>
      </Reveal>
    </section>
  )
}
