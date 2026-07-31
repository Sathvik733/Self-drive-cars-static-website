import { ArrowRight, CalendarDays, MapPin } from 'lucide-react'
import { Button, FormField } from './ui'

export function BookingPanel() {
  return (
    <form className="booking-panel" id="book" aria-labelledby="booking-title" onSubmit={(event) => event.preventDefault()}>
      <div className="booking-title"><span>01</span><div><b id="booking-title">Find your drive</b><small>Instant availability. No hidden fees.</small></div></div>
      <FormField label="Pickup location" icon={<MapPin aria-hidden="true" />}>
        <select defaultValue="tirupati"><option value="tirupati">Tirupati</option><option value="airport">Tirupati Airport</option><option value="railway">Railway Station</option></select>
      </FormField>
      <FormField label="Pickup date" icon={<CalendarDays aria-hidden="true" />}>
        <input type="date" aria-label="Pickup date" />
      </FormField>
      <FormField label="Return date" icon={<CalendarDays aria-hidden="true" />}>
        <input type="date" aria-label="Return date" />
      </FormField>
      <Button className="search-button" type="submit">View available cars <ArrowRight aria-hidden="true" /></Button>
    </form>
  )
}
