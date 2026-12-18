import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="page-shell">
      <h1>Бет табылмады</h1>
      <Link to="/">Басты бетке өту</Link>
    </main>
  )
}
