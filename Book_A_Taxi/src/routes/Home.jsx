import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="hero">
      <div>
        <h1>Ride anywhere, right now.</h1>
        <p>Reliable taxis, clean cars, pro drivers. Book in under 60 seconds.</p>
        <div style={{display:'flex', gap:12, marginTop:16}}>
          <Link to="/booking" className="btn">Book a Ride</Link>
          <Link to="/services" className="btn secondary">View Services</Link>
        </div>
        <div className="grid-3" style={{marginTop:24}}>
          <div className="card"><h3>Upfront Pricing</h3><p>No surprises—see the fare before you ride.</p></div>
          <div className="card"><h3>24/7 Support</h3><p>Real humans if you ever need help.</p></div>
          <div className="card"><h3>Pro Drivers</h3><p>Licensed, background-checked, courteous.</p></div>
        </div>
      </div>
      <div className="card">
        <h2>Quick Booking</h2>
        <p>Short on time? Start a booking and finish later.</p>
        <Link to="/booking" className="btn">Start Booking</Link>
      </div>
    </section>
  )
}
