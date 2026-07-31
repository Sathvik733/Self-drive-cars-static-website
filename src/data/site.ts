import { BatteryCharging, BriefcaseBusiness, CalendarCheck, Car, Crown, Gauge, Headphones, Heart, IndianRupee, Plane, ShieldCheck, Sparkles, Users, Van, Wrench } from 'lucide-react'

export const navigation = [
  { label: 'Home', href: '#top' },
  { label: 'Cars', href: '#fleet' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Locations', href: '#destinations' },
  { label: 'About', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
]

export type Vehicle = {
  name: string
  category: string
  price: string
  seats: number
  transmission: string
  fuel: string
  tone: 'pearl' | 'midnight' | 'champagne'
  featured?: boolean
}

export const fleet: Vehicle[] = [
  { name: 'Toyota Fortuner', category: 'Premium SUV', price: '₹5,499', seats: 7, transmission: 'Automatic', fuel: 'Diesel', tone: 'pearl', featured: true },
  { name: 'Mahindra Thar', category: 'Adventure 4×4', price: '₹3,999', seats: 4, transmission: 'Automatic', fuel: 'Diesel', tone: 'midnight' },
  { name: 'Kia Carens', category: 'Luxury Family', price: '₹3,499', seats: 7, transmission: 'Automatic', fuel: 'Petrol', tone: 'champagne' },
]

export const journeys = [
  { icon: Plane, title: 'Airport transfers', text: 'Land, collect your keys, and leave on your schedule.' },
  { icon: Users, title: 'Family escapes', text: 'Spacious, comfortable cars made for everyone you love.' },
  { icon: BriefcaseBusiness, title: 'Business travel', text: 'Arrive composed with flexible corporate rentals.' },
  { icon: Heart, title: 'Weddings & events', text: 'Premium vehicles for days that deserve something special.' },
]

export const benefits = [
  { icon: IndianRupee, title: 'Affordable pricing', text: 'Premium cars at honest daily rates, with transparent deposits and no surprise charges.' },
  { icon: Sparkles, title: 'Well maintained vehicles', text: 'Every car is inspected, serviced, cleaned, and sanitized before each handover.' },
  { icon: Wrench, title: '24/7 roadside assistance', text: 'Round-the-clock help keeps your journey moving wherever the road takes you.' },
  { icon: CalendarCheck, title: 'Easy booking', text: 'Choose your car, dates, and pickup in minutes with simple documentation.' },
  { icon: Gauge, title: 'Unlimited kilometre packages', text: 'Travel farther with flexible packages designed for long-distance journeys.' },
  { icon: Headphones, title: 'Professional customer support', text: 'A knowledgeable local team is ready to help before, during, and after your rental.' },
]

export const trustMetrics = [
  { value: '4.9/5', label: 'Guest rating' },
  { value: '2,500+', label: 'Happy journeys' },
  { value: '24/7', label: 'Roadside support' },
  { value: '15 min', label: 'Fast handover' },
]

export const categories = [
  { icon: Car, name: 'Hatchbacks', slug: 'hatchbacks', description: 'Smart, nimble cars for effortless city drives and quick weekend plans.', count: '08 cars', tone: 'silver' },
  { icon: BriefcaseBusiness, name: 'Sedans', slug: 'sedans', description: 'Refined comfort and confident highway manners for work or leisure.', count: '06 cars', tone: 'blue' },
  { icon: ShieldCheck, name: 'SUVs', slug: 'suvs', description: 'Space, strength, and road presence for longer journeys and every terrain.', count: '12 cars', tone: 'pearl' },
  { icon: Crown, name: 'Luxury Cars', slug: 'luxury', description: 'Exceptional design and first-class comfort for moments that matter.', count: '05 cars', tone: 'gold' },
  { icon: BatteryCharging, name: 'Electric Cars', slug: 'electric', description: 'Quiet, modern mobility with instant response and zero tailpipe emissions.', count: '04 cars', tone: 'electric' },
  { icon: Van, name: 'Family Cars', slug: 'family', description: 'Flexible seating and generous luggage room for everyone you bring along.', count: '09 cars', tone: 'champagne' },
] as const

export const destinations = [
  { name: 'Hyderabad', distance: '560 km', vehicle: 'Premium Sedan', duration: '9 hr 30 min', tone: 'city', code: 'HYD' },
  { name: 'Tirupati', distance: '18 km', vehicle: 'City Hatchback', duration: '35 min', tone: 'temple', code: 'TIR' },
  { name: 'Bangalore', distance: '250 km', vehicle: 'Comfort SUV', duration: '5 hr 15 min', tone: 'garden', code: 'BLR' },
  { name: 'Vizag', distance: '760 km', vehicle: 'Family SUV', duration: '13 hr', tone: 'coast', code: 'VTZ' },
  { name: 'Goa', distance: '690 km', vehicle: 'Adventure SUV', duration: '12 hr 30 min', tone: 'sunset', code: 'GOI' },
  { name: 'Chennai', distance: '135 km', vehicle: 'Executive Sedan', duration: '2 hr 45 min', tone: 'marina', code: 'MAA' },
] as const

export const pricingPlans = [
  { name: 'Economy', eyebrow: 'Everyday value', price: '₹1,499', dailyLimit: '250 km / day', extraKm: '₹9 / km', deposit: '₹5,000', description: 'Efficient, comfortable cars for city days and short getaways.', featured: false },
  { name: 'Premium', eyebrow: 'Most popular', price: '₹3,499', dailyLimit: '300 km / day', extraKm: '₹13 / km', deposit: '₹10,000', description: 'More space, refinement, and confidence for memorable road trips.', featured: true },
  { name: 'Luxury', eyebrow: 'First-class drive', price: '₹5,999', dailyLimit: '300 km / day', extraKm: '₹18 / km', deposit: '₹20,000', description: 'Our finest vehicles for celebrations, business, and special escapes.', featured: false },
] as const
