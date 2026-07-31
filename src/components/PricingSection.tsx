import { pricingPlans } from '../data/site'
import { Reveal } from './Reveal'
import { PricingCard, SectionTitle } from './ui'

export function PricingSection() {
  return (
    <section className="pricing-section section-pad" id="pricing" aria-labelledby="pricing-title">
      <Reveal>
        <SectionTitle
          eyebrow="Clear from the beginning"
          align="center"
          description="Choose the experience that fits your journey. Every plan includes standard insurance and 24/7 roadside support."
        >
          <span id="pricing-title">Premium freedom.<br /><em>Transparent pricing.</em></span>
        </SectionTitle>
      </Reveal>
      <div className="pricing-grid">
        {pricingPlans.map((plan, index) => (
          <Reveal key={plan.name} delay={index * .09}>
            <PricingCard {...plan} />
          </Reveal>
        ))}
      </div>
      <p className="pricing-note">Prices are starting rates and may vary by vehicle, season, and rental duration. Security deposits are refundable subject to rental terms.</p>
    </section>
  )
}
