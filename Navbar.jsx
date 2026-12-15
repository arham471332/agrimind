import { useState } from 'react'
import { Leaf, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const links = ['Features', 'AI Agents', 'Live Demo', 'Architecture', 'Future Scope']
  const scrollTo = (label) => {
    document.getElementById(label.toLowerCase().replaceAll(' ', '-'))?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }
  return (
    <header className="navbar">
      <button className="brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="AgriMind home">
        <span className="brand-mark"><Leaf size={20} /></span>
        <span>Agri<span>Mind</span></span>
      </button>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        {links.map((link) => <button key={link} onClick={() => scrollTo(link)}>{link}</button>)}
      </nav>
      <button className="nav-cta" onClick={() => scrollTo('Live Demo')}>Launch Dashboard <span>→</span></button>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
    </header>
  )
}
