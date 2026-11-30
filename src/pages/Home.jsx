import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main className="page hero">
      <span className="hero-emoji" aria-hidden="true">🐾</span>
      <h1>Pet Playground</h1>
      <p className="lead">A cheerful place to pet, feed and play with your virtual friends.</p>
      <div className="actions">
        <Link className="button" to="/playground">Open the playground</Link>
        <Link className="button" to="/restaurant">Visit the Bird Restaurant</Link>
      </div>
    </main>
  )
}
