import { HashRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Playground from './pages/Playground.jsx'
import './App.css'

// Pages use HashRouter so each one has its own address (for example #/playground).
export default function App() {
  return (
    <HashRouter>
      <header className="site-header">
        <Link to="/" className="brand">Pet Playground</Link>
        <nav>
          <Link to="/playground">Playground</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/playground" element={<Playground />} />
      </Routes>
    </HashRouter>
  )
}
