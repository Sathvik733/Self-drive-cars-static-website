import { ArrowRight, Check, ChevronRight, Quote, Star } from 'lucide-react'
import { BookingPanel } from './components/BookingPanel'
import { BrandMark } from './components/BrandMark'
import { CategoriesSection } from './components/CategoriesSection'
import { DestinationsSection } from './components/DestinationsSection'
import { FleetCard } from './components/FleetCard'
import { Header } from './components/Header'
import { RentalProcessSection } from './components/RentalProcessSection'
import { PricingSection } from './components/PricingSection'
import { Reveal } from './components/Reveal'
import { VehicleScene } from './components/VehicleScene'
import { WhyChooseSection } from './components/WhyChooseSection'
import { ButtonLink, SectionTitle } from './components/ui'
import { fleet, journeys, trustMetrics } from './data/site'

function App() {
  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main">Skip to main content</a>
      <Header />
      <main id="main">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span>Premium self-drive rentals</span><i /></p>
            <h1 id="hero-title">Your journey.<br /><em>Your rules.</em></h1>
            <p>Drive premium cars across Tirupati and beyond. Clean vehicles, transparent pricing, and the freedom to go wherever the road takes you.</p>
            <div className="hero-actions">
              <ButtonLink href="#book">Find your car <ArrowRight aria-hidden="true" /></ButtonLink>
              <a className="play-link" href="#fleet"><span><ChevronRight aria-hidden="true" /></span>Explore our fleet</a>
            </div>
            <div className="hero-trust">
              <div className="avatars" aria-hidden="true"><span>RK</span><span>AM</span><span>VS</span></div>
              <div><span className="stars"><Star /><Star /><Star /><Star /><Star /></span><small>Trusted by 2,500+ travellers</small></div>
            </div>
          </div>
          <div className="hero-visual"><VehicleScene /></div>
          <BookingPanel />
        </section>

        <section className="trust-strip" aria-label="Tirumala service highlights">
          {trustMetrics.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}
        </section>

        <CategoriesSection />

        <section className="fleet-section section-pad" id="fleet">
          <Reveal className="section-heading">
            <SectionTitle eyebrow="Choose your drive">Premium cars for<br /><em>every kind of journey.</em></SectionTitle>
            <p>From city-ready comfort to highway confidence, every car is meticulously maintained and ready when you are.</p>
          </Reveal>
          <div className="fleet-grid">
            {fleet.map((vehicle, index) => <Reveal delay={index * .08} key={vehicle.name}><FleetCard vehicle={vehicle} /></Reveal>)}
          </div>
          <a className="all-cars-link" href="#book">View all available cars <ArrowRight /></a>
        </section>

        <section className="journeys-section section-pad" id="journeys">
          <Reveal className="journeys-heading">
            <SectionTitle eyebrow="Made for real life" theme="dark">One key.<br /><em>Endless reasons to go.</em></SectionTitle>
          </Reveal>
          <div className="journey-grid">
            {journeys.map((journey, index) => {
              const Icon = journey.icon
              return <Reveal className="journey-card" delay={index * .07} key={journey.title}><span className="journey-number">0{index + 1}</span><Icon aria-hidden="true" /><h3>{journey.title}</h3><p>{journey.text}</p></Reveal>
            })}
          </div>
        </section>

        <WhyChooseSection />
        <RentalProcessSection />
        <PricingSection />
        <DestinationsSection />

        <section className="testimonial-section section-pad">
          <Reveal className="testimonial-card">
            <Quote aria-hidden="true" />
            <blockquote>“The Fortuner was spotless, the paperwork took minutes, and the team answered immediately when we needed help. Our family trip felt completely effortless.”</blockquote>
            <div className="guest"><span>SR</span><div><b>Sai Ram</b><small>Family trip to Pondicherry</small></div><i><Star /> 5.0</i></div>
          </Reveal>
        </section>

        <section className="cta-section" id="contact">
          <Reveal>
            <p className="eyebrow"><span>Your next drive starts here</span><i /></p>
            <h2>Ready to take<br /><em>the wheel?</em></h2>
            <p>Choose your car today. We will have it clean, checked, and waiting.</p>
            <div className="cta-actions"><ButtonLink href="#book" size="lg">Book your car <ArrowRight /></ButtonLink><a href="tel:+919876543210">Call +91 98765 43210</a></div>
            <span className="cta-note"><Check /> Free cancellation up to 24 hours before pickup</span>
          </Reveal>
        </section>
      </main>
      <footer>
        <div className="footer-brand"><BrandMark /><p>Premium self-drive car rentals for every road ahead.</p></div>
        <div><b>Explore</b><a href="#fleet">Our fleet</a><a href="#journeys">Journeys</a><a href="#why-us">Why us</a></div>
        <div><b>Contact</b><a href="tel:+919876543210">+91 98765 43210</a><a href="mailto:hello@tirumalaselfdrive.example">Email us</a><span>Tirupati, Andhra Pradesh</span></div>
        <p className="copyright">© 2026 Tirumala Self Driving Cars</p>
      </footer>
    </div>
  )
}

export default App
