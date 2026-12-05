import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './page-navigation.css'

type PageKey = 'home' | 'shop' | 'barbers' | 'history' | 'account'

const pages: { id: PageKey; label: string; to: string }[] = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'shop', label: 'The shop', to: '/shop' },
  { id: 'barbers', label: 'Our barbers', to: '/barbers' },
  { id: 'history', label: 'History', to: '/history' },
  { id: 'account', label: 'Account', to: '/login?mode=signup' },
]

function PageNavigation({ active, tone = 'dark' }: { active: PageKey; tone?: 'dark' | 'light' }) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`page-navigation page-navigation--${tone} ${open ? 'is-open' : ''}`}>
      <button className="page-navigation-toggle" type="button" aria-label={open ? 'Close site navigation' : 'Open site navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>
      <nav className="page-navigation-links" aria-label="Site navigation">
        {pages.map((page) => (
          <Link className={page.id === active ? 'is-active' : ''} aria-current={page.id === active ? 'page' : undefined} to={page.to} key={page.id} onClick={() => setOpen(false)}>{page.label}</Link>
        ))}
      </nav>
    </div>
  )
}

export default PageNavigation