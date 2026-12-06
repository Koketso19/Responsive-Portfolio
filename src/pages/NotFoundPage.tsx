import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <main className="not-found">
      <p>404 / PAGE NOT FOUND</p>
      <h1>There’s nothing here yet.</h1>
      <Link className="button button--primary" to="/">Return home ↗</Link>
    </main>
  )
}
