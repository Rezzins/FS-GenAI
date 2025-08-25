import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './styles.css'
import RootLayout from './routes/RootLayout.jsx'
import Home from './routes/Home.jsx'
import About from './routes/About.jsx'
import Services from './routes/Services.jsx'
import Contact from './routes/Contact.jsx'
import Booking from './routes/Booking.jsx'
import NotFound from './routes/NotFound.jsx'

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/services', element: <Services /> },
      { path: '/contact', element: <Contact /> },
      { path: '/booking', element: <Booking /> },
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
