import { Link, useRouteError } from 'react-router-dom'

export default function NotFound() {
  const err = useRouteError()
  return (
    <section>
      <h1>Oops</h1>
      <p>We couldn’t find that page.</p>
      {err && <pre style={{whiteSpace:'pre-wrap'}}>{(err.status || '') + ' ' + (err.statusText || '')}</pre>}
      <Link to="/" className="btn" style={{marginTop:12}}>Back Home</Link>
    </section>
  )
}
