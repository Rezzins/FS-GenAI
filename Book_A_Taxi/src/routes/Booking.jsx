import React from 'react'
import { useState } from 'react'

const initial = {
  name: '', phone: '', email: '',
  pickup: '', dropoff: '',
  date: '', time: '',
  service: 'city', passengers: 1, notes: ''
}

function validate(v) {
  const errors = {}
  if (!v.name.trim()) errors.name = 'Your name is required.'
  if (!/^\+?[0-9\-\s()]{7,}$/.test(v.phone)) errors.phone = 'Enter a valid phone number.'
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = 'Enter a valid email or leave blank.'
  if (!v.pickup.trim()) errors.pickup = 'Pickup location is required.'
  if (!v.dropoff.trim()) errors.dropoff = 'Dropoff location is required.'
  if (!v.date) errors.date = 'Select a date.'
  if (!v.time) errors.time = 'Select a time.'
  if (v.passengers < 1 || v.passengers > 6) errors.passengers = 'Passengers must be 1–6.'
  return errors
}

export default function Booking() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function onChange(e) {
    const { name, value } = e.target
    setValues(prev => ({ ...prev, [name]: name === 'passengers' ? Number(value) : value }))
  }

  function onSubmit(e) {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      setSubmitted(true)
      // In a real app, send to API here.
      console.log('Booking payload', values)
    }
  }

  function field(id, label, input) {
    return (
      <div>
        <label htmlFor={id}>{label}</label>
        {input}
        {errors[id] && <div className="error" role="alert">{errors[id]}</div>}
      </div>
    )
  }

  if (submitted) {
    return (
      <section className="card" style={{maxWidth:720}}>
        <h1>Booking Submitted</h1>
        <p>Thanks {values.name}! We’ll text you at {values.phone} to confirm.</p>
      </section>
    )
  }

  return (
    <section>
      <h1>Book a Ride</h1>
      <form className="card form" onSubmit={onSubmit} noValidate aria-describedby="formHelp" style={{maxWidth:720}}>
        <p id="formHelp" className="sr-only">All required fields are marked.</p>
        {field('name', 'Full Name *', (
          <input id="name" name="name" value={values.name} onChange={onChange} required aria-invalid={!!errors.name} />
        ))}
        <div className="grid-2">
          {field('phone', 'Phone *', (
            <input id="phone" name="phone" value={values.phone} onChange={onChange} required inputMode="tel" aria-invalid={!!errors.phone} />
          ))}
          {field('email', 'Email (optional)', (
            <input id="email" name="email" value={values.email} onChange={onChange} inputMode="email" aria-invalid={!!errors.email} />
          ))}
        </div>
        <div className="grid-2">
          {field('pickup', 'Pickup *', (
            <input id="pickup" name="pickup" value={values.pickup} onChange={onChange} required aria-invalid={!!errors.pickup} />
          ))}
          {field('dropoff', 'Dropoff *', (
            <input id="dropoff" name="dropoff" value={values.dropoff} onChange={onChange} required aria-invalid={!!errors.dropoff} />
          ))}
        </div>
        <div className="grid-2">
          {field('date', 'Date *', (
            <input id="date" type="date" name="date" value={values.date} onChange={onChange} required aria-invalid={!!errors.date} />
          ))}
          {field('time', 'Time *', (
            <input id="time" type="time" name="time" value={values.time} onChange={onChange} required aria-invalid={!!errors.time} />
          ))}
        </div>
        <div className="grid-2">
          {field('service', 'Service', (
            <select id="service" name="service" value={values.service} onChange={onChange}>
              <option value="city">City Ride</option>
              <option value="airport">Airport Transfer</option>
              <option value="premium">Premium</option>
            </select>
          ))}
          {field('passengers', 'Passengers (1–6)', (
            <input id="passengers" type="number" min="1" max="6" name="passengers" value={values.passengers} onChange={onChange} />
          ))}
        </div>
        {field('notes', 'Notes', (
          <textarea id="notes" name="notes" rows="3" value={values.notes} onChange={onChange} />
        ))}
        <button className="btn" type="submit">Submit Booking</button>
      </form>
    </section>
  )
}
