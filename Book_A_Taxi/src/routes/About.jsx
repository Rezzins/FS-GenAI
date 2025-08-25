export default function About() {
  return (
    <section>
      <h1>About Us</h1>
      <p>Book_A_Taxi is a modern ride booking platform focused on safety, reliability, and transparency.</p>
      <div className="grid-2" style={{marginTop:16}}>
        <div className="card">
          <h2>Our Mission</h2>
          <p>Make city travel effortless with fair prices and delightful service.</p>
        </div>
        <div className="card">
          <h2>Why Choose Us</h2>
          <ul>
            <li>Fast pickups and accurate ETAs</li>
            <li>Transparent, upfront pricing</li>
            <li>Clean, well-maintained vehicles</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
