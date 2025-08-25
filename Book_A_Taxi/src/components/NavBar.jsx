import { NavLink } from 'react-router-dom'

export default function NavBar() {
  return (
    <nav className="navbar" aria-label="Primary">
      <div className="navbar-inner">
        <NavLink to="/" className="brand" aria-label="Book_A_Taxi Home">
          <span className="brand-badge">BT</span>
          <span>Book A Taxi</span>
        </NavLink>
        <div className="nav" role="menubar" aria-label="Main">
          <NavLink to="/" role="menuitem">Home</NavLink>
          <NavLink to="/about" role="menuitem">About</NavLink>
          <NavLink to="/services" role="menuitem">Services</NavLink>
          <NavLink to="/booking" role="menuitem">Book a Ride</NavLink>
          <NavLink to="/contact" role="menuitem">Contact</NavLink>
        </div>
      </div>
    </nav>
  )
}
