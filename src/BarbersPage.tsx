import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { barbers } from './barbers'
import type { Barber } from './barbers'
import PageNavigation from './PageNavigation'
import './barbers.css'

const logo = new URL('../images/urcut-logo.webp', import.meta.url).href
const shop = new URL('../images/shop-interior.webp', import.meta.url).href

function BarberOption({ barber, index, selected, onSelect }: { barber: Barber; index: number; selected: boolean; onSelect: () => void }) {
  return (
    <button className={`barber-option-card ${selected ? 'is-selected' : ''}`} type="button" data-barber-id={barber.id} aria-pressed={selected} onClick={onSelect}>
      <div className="barber-option-image">
        <img src={barber.image} alt={`${barber.name}, ${barber.title}`} loading="eager" decoding="async" />
      </div>
      <div className="barber-option-copy">
        <span>{String(index + 1).padStart(2, '0')} / 07 · {barber.specialty}</span>
        <strong>{barber.name}</strong>
      </div>
    </button>
  )
}

function BarbersPage() {
  const railRef = useRef<HTMLDivElement>(null)
  const [selectedBarberId, setSelectedBarberId] = useState(barbers[0].id)
  const selectedBarber = barbers.find((barber) => barber.id === selectedBarberId) ?? barbers[0]
  const selectedIndex = barbers.findIndex((barber) => barber.id === selectedBarber.id)

  const scrollRail = (direction: -1 | 1) => {
    const rail = railRef.current
    if (!rail) return
    const nextIndex = Math.max(0, Math.min(barbers.length - 1, selectedIndex + direction))
    const nextBarber = barbers[nextIndex]
    const nextCard = rail.querySelector<HTMLElement>(`[data-barber-id="${nextBarber.id}"]`)
    if (!nextCard) return

    setSelectedBarberId(nextBarber.id)
    const railLeft = rail.getBoundingClientRect().left
    const cardLeft = nextCard.getBoundingClientRect().left
    rail.scrollTo({ left: Math.max(0, rail.scrollLeft + cardLeft - railLeft), behavior: 'instant' })
  }

  return (
    <main className="barbers-page">
      <header className="barbers-header">
        <Link className="barbers-brand" to="/" aria-label="urcut home"><img src={logo} alt="" /><span>urcut<small>BARBER STUDIO</small></span></Link>
        <PageNavigation active="barbers" />
        <Link className="barbers-book-link" to="/#book">Book a chair <ArrowUpRight size={15} /></Link>
      </header>

      <section className="barbers-intro" style={{ backgroundImage: `linear-gradient(90deg, rgba(16,17,16,.91), rgba(16,17,16,.68) 52%, rgba(16,17,16,.36)), url(${shop})` }}>
        <p className="eyebrow"><span className="status-dot" /> THE PEOPLE BEHIND THE CUTS</p>
        <div className="barbers-intro-main"><h1>Good hands.<br /><span>Good people.</span></h1><p>Seven barbers, seven points of view. Find the person who gets your style, then settle into the chair.</p></div>
        <p className="barber-data-note">DEMO PROFILES · EXPERIENCE, RATINGS AND PRICES ARE SAMPLE VALUES</p>
        <div className="barbers-intro-footer"><span>THE URCUT TEAM · SHOREDITCH</span><span>07 BARBERS <i>·</i> ONE GOOD SHOP</span></div>
      </section>

      <section className="barber-explorer" aria-label="Explore the urcut barbers">
        <div className="barber-explorer-heading"><div><p className="barber-data-note">MEET YOUR BARBER</p><h2>Find your person.</h2></div><div className="barber-rail-controls"><button type="button" aria-label="Scroll barbers left" onClick={() => scrollRail(-1)}><ArrowLeft size={17} /></button><button type="button" aria-label="Scroll barbers right" onClick={() => scrollRail(1)}><ArrowRight size={17} /></button></div></div>
        <div className="barber-rail" ref={railRef} aria-label="Choose a barber">
          {barbers.map((barber, index) => <BarberOption barber={barber} index={index} selected={barber.id === selectedBarber.id} onSelect={() => setSelectedBarberId(barber.id)} key={barber.id} />)}
        </div>
        <div className="barber-rail-note"><span>SCROLL OR SWIPE TO EXPLORE</span><span>{String(selectedIndex + 1).padStart(2, '0')} <i>/</i> 07</span></div>
      </section>

      <section className="barber-detail" aria-live="polite" aria-label={`Details for ${selectedBarber.name}`}>
        <figure className="barber-detail-image"><img src={selectedBarber.image} alt={`${selectedBarber.name}, ${selectedBarber.title}`} /><figcaption>{String(selectedIndex + 1).padStart(2, '0')} / 07 · {selectedBarber.specialty}</figcaption></figure>
        <div className="barber-detail-copy">
          <p className="barber-data-note">{selectedBarber.title.toUpperCase()} · SHOREDITCH</p>
          <h2>{selectedBarber.name}</h2>
          <p className="barber-detail-introduction">{selectedBarber.introduction}</p>
          <div className="barber-detail-facts"><span><strong>{selectedBarber.experience} years</strong><small>EXPERIENCE</small></span><span><strong><Star size={15} fill="currentColor" /> {selectedBarber.rating}</strong><small>DEMO RATING</small></span><span><strong>${selectedBarber.price}+</strong><small>CUTS FROM</small></span></div>
          <Link className="barber-detail-book" to={`/?barber=${selectedBarber.id}#book`}>Book with {selectedBarber.name.split(' ')[0]} <ArrowUpRight size={15} /></Link>
        </div>
      </section>

      <footer className="barbers-footer"><Link className="barbers-brand" to="/" aria-label="urcut home"><img src={logo} alt="" /><span>urcut<small>BARBER STUDIO</small></span></Link><span>GOOD HAIR IS A GOOD PLACE TO START.</span><Link to="/#book">FIND YOUR CHAIR <ArrowUpRight size={13} /></Link></footer>
    </main>
  )
}

export default BarbersPage