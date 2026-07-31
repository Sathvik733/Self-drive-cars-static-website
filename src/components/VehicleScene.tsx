import { motion, useReducedMotion } from 'framer-motion'
import { CheckCircle2, MapPin } from 'lucide-react'

export function VehicleScene() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="vehicle-scene">
      <div className="hero-halo" />
      <motion.div className="availability-card" animate={reduceMotion ? undefined : { y: [0, -7, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
        <CheckCircle2 aria-hidden="true" /><span><b>Ready today</b>12 premium cars nearby</span>
      </motion.div>
      <svg className="hero-car" viewBox="0 0 900 440" role="img" aria-label="Premium white SUV available for rental">
        <defs>
          <linearGradient id="rentalBody" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" /><stop offset=".45" stopColor="#d9dcdf" /><stop offset="1" stopColor="#747b82" /></linearGradient>
          <linearGradient id="rentalGlass" x1="0" y1="0" x2="1" y2=".5"><stop stopColor="#27435b" /><stop offset="1" stopColor="#091521" /></linearGradient>
        </defs>
        <ellipse className="car-shadow" cx="470" cy="355" rx="330" ry="34" />
        <path fill="url(#rentalBody)" d="M94 276c15-46 42-70 96-82l109-23 93-78c22-18 49-27 78-27h128c31 0 55 9 76 30l86 86 70 25c25 9 39 29 44 60l-9 45-89 17H172l-100-24 22-49Z" />
        <path fill="url(#rentalGlass)" d="m329 165 78-63c17-13 36-19 58-19h119c27 0 48 8 66 27l66 68-387-13Z" />
        <path className="car-line" d="M101 271c171-25 474-23 741 2M327 169l-12 100M719 183l25 92M484 85v80" />
        <path className="headlight" d="m769 214 69 24-7 23-77-11Z" />
        <path className="taillight" d="m104 227 58-22 11 18-65 23Z" />
        <g className="car-wheel"><circle cx="245" cy="318" r="68" /><circle className="wheel-rim" cx="245" cy="318" r="42" /><path d="m245 279 9 28 29 11-29 10-9 29-10-29-29-10 29-11 10-28Z" /></g>
        <g className="car-wheel"><circle cx="700" cy="318" r="68" /><circle className="wheel-rim" cx="700" cy="318" r="42" /><path d="m700 279 9 28 29 11-29 10-9 29-10-29-29-10 29-11 10-28Z" /></g>
      </svg>
      <div className="location-pill"><MapPin aria-hidden="true" /><span>Pickup in <b>Tirupati</b></span></div>
      <div className="route route-one" /><div className="route route-two" />
    </div>
  )
}
