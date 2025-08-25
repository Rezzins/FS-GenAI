import { Outlet } from 'react-router-dom'
import NavBar from '../components/NavBar.jsx'
import SiteFooter from '../components/SiteFooter.jsx'

export default function RootLayout() {
  return (
    <>
      <NavBar />
      <main className="container">
        <Outlet />
      </main>
      <SiteFooter />
    </>
  )
}
