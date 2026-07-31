import { motion, useReducedMotion } from 'framer-motion'
import { CalendarDays, CarFront, ClipboardCheck, KeyRound } from 'lucide-react'
import { Reveal } from './Reveal'
import { SectionTitle } from './ui'

const rentalSteps = [
  { icon: CarFront, title: 'Choose vehicle', description: 'Explore our premium fleet and select the car that fits your journey.' },
  { icon: CalendarDays, title: 'Select dates', description: 'Choose convenient pickup and return times, along with your location.' },
  { icon: ClipboardCheck, title: 'Complete booking', description: 'Share your licence details and confirm with transparent pricing.' },
  { icon: KeyRound, title: 'Drive away', description: 'Collect your clean, inspected car and enjoy the freedom of the road.' },
] as const

export function RentalProcessSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="process-section section-pad" id="process" aria-labelledby="process-title">
      <Reveal>
        <SectionTitle
          eyebrow="Simple from start to finish"
          align="center"
          description="Four effortless steps stand between you and your next journey."
        >
          <span id="process-title">Book in minutes.<br /><em>Drive on your terms.</em></span>
        </SectionTitle>
      </Reveal>

      <div className="process-timeline">
        <motion.div
          className="process-line-progress process-line-desktop"
          initial={reduceMotion ? false : { scaleX: 0 }}
          whileInView={reduceMotion ? undefined : { scaleX: 1 }}
          viewport={{ once: true, amount: .35 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        />
        <motion.div
          className="process-line-progress process-line-mobile"
          initial={reduceMotion ? false : { scaleY: 0 }}
          whileInView={reduceMotion ? undefined : { scaleY: 1 }}
          viewport={{ once: true, amount: .25 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        />
        <ol>
          {rentalSteps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.li
                key={step.title}
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: .5 }}
                transition={{ duration: .6, delay: reduceMotion ? 0 : index * .1, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="process-node">
                  <span>0{index + 1}</span>
                  <Icon aria-hidden="true" />
                </div>
                <div className="process-copy">
                  <p>Step {index + 1}</p>
                  <h3>{step.title}</h3>
                  <span>{step.description}</span>
                </div>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
