import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Clock3, History, Menu, Scissors, X } from 'lucide-react'
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import AuthPage from './AuthPage'
import BarbersPage from './BarbersPage'
import HistoryPage from './HistoryPage'
import ShopPage from './ShopPage'
import { barbers } from './barbers'
import { clearPendingBooking, getActiveDemoAccount, getDemoAccountByEmail, getPendingBooking, recordDemoBooking, savePendingBooking } from './auth'
import type { PendingBooking } from './auth'

const media = {
  shop: new URL('../images/shop-interior.webp', import.meta.url).href,
  haircut: new URL('../images/haircut-sharp.webp', import.meta.url).href,
  tools: new URL('../images/barber-tools.webp', import.meta.url).href,
  marcus: new URL('../images/marcus.webp', import.meta.url).href,
  logo: new URL('../images/urcut-logo.webp', import.meta.url).href,
  heroVideo: new URL('../videos/new-video.mp4', import.meta.url).href,
  craftVideo: new URL('../videos/gemini_generated_video_811855cd.mp4', import.meta.url).href,
}

const services = [
  { name: 'Classic Cut', category: 'Haircuts', description: 'Clipper and scissor cut, washed and styled.', duration: '30 min', price: 35 },
  { name: 'Skin Fade', category: 'Haircuts', description: 'Bald to blended fade with a sharp line-up.', duration: '45 min', price: 42 },
  { name: 'Scissor Cut', category: 'Haircuts', description: 'All-scissor work for longer styles.', duration: '45 min', price: 40 },
  { name: 'Buzz Cut', category: 'Haircuts', description: 'One guard all over, edges cleaned up.', duration: '20 min', price: 25 },
  { name: 'Kids Cut', category: 'Haircuts', description: 'Ages 12 and under.', duration: '35 min', price: 28 },
  { name: 'Beard Trim & Line-up', category: 'Beard', description: 'Shape, trim and razor-sharp edges.', duration: '20 min', price: 20 },
  { name: 'Hot Towel Shave', category: 'Beard', description: 'Straight-razor shave with hot towels.', duration: '30 min', price: 35 },
  { name: 'Cut + Beard', category: 'Combos', description: 'Any haircut plus a beard trim.', duration: '50 min', price: 52 },
  { name: 'The Works', category: 'Combos', description: 'Cut, beard trim and a hot towel finish.', duration: '75 min', price: 75 },
]

const timeSlots = ['09:30', '10:15', '11:00', '12:30', '13:15', '14:00', '15:30', '16:15']

function HomePage() {
  const heroVideoRef = useRef<HTMLVideoElement>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const activeAccount = getActiveDemoAccount()
  const [service, setService] = useState(services[0])
  const [barber, setBarber] = useState(() => barbers.find((item) => item.id === new URLSearchParams(location.search).get('barber')) ?? barbers[0])
  const [selectedDate, setSelectedDate] = useState(0)
  const [selectedTime, setSelectedTime] = useState('10:15')
  const [name, setName] = useState(activeAccount?.name ?? '')
  const [email, setEmail] = useState(activeAccount?.email ?? '')
  const [confirmed, setConfirmed] = useState(false)
  const [confirmedBooking, setConfirmedBooking] = useState<PendingBooking | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let previousScrollY = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
      const pageProgress = scrollableHeight > 0 ? Math.min(currentScrollY / scrollableHeight, 1) : 0
      const video = heroVideoRef.current
      const hero = video?.closest('.hero')
      const heroVisible = hero !== undefined && hero !== null && hero.getBoundingClientRect().bottom > 0

      document.documentElement.style.setProperty('--page-progress', `${pageProgress * 100}%`)
      document.querySelector('.site-header')?.classList.toggle('is-scrolled', currentScrollY > 24)

      if (currentScrollY > previousScrollY) {
        video?.pause()
      } else if (currentScrollY < previousScrollY && heroVisible && video?.paused) {
        void video.play().catch(() => undefined)
      }

      previousScrollY = currentScrollY
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (new URLSearchParams(location.search).get('booking') !== 'confirmed') return

    const pendingBooking = getPendingBooking()
    const activeAccount = getActiveDemoAccount()
    if (!pendingBooking || !activeAccount || activeAccount.email !== pendingBooking.email.toLowerCase()) {
      navigate('/', { replace: true })
      return
    }

    recordDemoBooking(pendingBooking)
    setConfirmedBooking(pendingBooking)
    setName(pendingBooking.name)
    setEmail(pendingBooking.email)
    setConfirmed(true)
    clearPendingBooking()
    navigate('/', { replace: true })
  }, [location.search, navigate])

  const dates = Array.from({ length: 6 }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() + index + 1)
    return {
      weekday: date.toLocaleDateString('en', { weekday: 'short' }),
      day: date.getDate(),
      month: date.toLocaleDateString('en', { month: 'short' }),
      dateValue: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`,
    }
  })

  const makeBooking = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const booking: PendingBooking = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      serviceName: service.name,
      price: service.price,
      barberName: barber.name,
      dateLabel: `${dates[selectedDate].weekday}, ${dates[selectedDate].day} ${dates[selectedDate].month}`,
      appointmentAt: new Date(`${dates[selectedDate].dateValue}T${selectedTime}:00`).toISOString(),
      time: selectedTime,
      name: name.trim(),
      email: email.trim(),
    }

    const activeAccount = getActiveDemoAccount()
    if (!activeAccount || activeAccount.email !== booking.email.toLowerCase()) {
      savePendingBooking(booking)
      const mode = getDemoAccountByEmail(booking.email) ? 'login' : 'signup'
      navigate(`/login?mode=${mode}&next=booking`)
      return
    }

    recordDemoBooking(booking)
    setConfirmedBooking(booking)
    setConfirmed(true)
  }

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="urcut home"><img src={media.logo} alt="" /><span>urcut<small>BARBER STUDIO</small></span></a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a className="nav-active" href="#top" aria-current="page" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#book" onClick={() => setMenuOpen(false)}>Book a cut</a>
          <a href="/shop" onClick={() => setMenuOpen(false)}>The shop</a>
          <Link to="/barbers" onClick={() => setMenuOpen(false)}>Our barbers</Link>
          <Link to="/history" onClick={() => setMenuOpen(false)}>History</Link>
          <Link to="/login?mode=signup" onClick={() => setMenuOpen(false)}>Log in / Sign up</Link>
        </nav>
        <a className="header-cta" href="#book">Find your chair <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className="nav-scroll-progress" aria-hidden="true">
          <span className="nav-scroll-progress-line" />
          <span className="nav-scroll-scissors"><Scissors size={15} strokeWidth={2.2} /></span>
        </div>
      </header>

      <section className="hero" id="top">
        <video ref={heroVideoRef} className="hero-video" autoPlay muted loop playsInline poster={media.shop} aria-hidden="true">
          <source src={media.heroVideo} type="video/mp4" />
        </video>
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> INDEPENDENT BARBERING · EST. 2018</p>
          <h1><span>GOOD HAIR.</span><span className="outline-word">NO GUESSWORK.</span></h1>
          <p className="hero-description">A great cut changes how you move through the world. Find your barber, take your time, leave feeling like you.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#book">Book your cut <ArrowUpRight size={16} /></a>
            <Link className="button button-outline" to="/barbers">Know your barbers <ArrowRight size={15} /></Link>
            <span className="availability"><span className="status-dot" /> NEXT CHAIR · TODAY 10:15</span>
          </div>
          <div className="hero-footnote"><span>GOOD PEOPLE. GOOD HAIR.</span><span>51°30' N — LONDON</span></div>
        </div>
        <div className="hero-visual">
          <div className="image-label"><span>THE CRAFT, WITHOUT THE FUSS</span><ArrowUpRight size={16} /></div>
          <div className="image-index">01 <span>—</span> 03</div>
        </div>
        <a className="scroll-cue" href="#book"><span>SCROLL TO BOOK</span><ArrowDown size={14} /></a>
      </section>

      <section className="booking-section" id="book">
        <div className="section-heading">
          <p className="eyebrow"><span className="section-number">01</span> YOUR NEXT APPOINTMENT</p>
          <div className="booking-title-row">
            <div><h2>Make it <span>yours.</span></h2><p>Pick your cut, pick your person. We’ll take it from here.</p></div>
            <div className="booking-shop-thumb"><img src={media.shop} alt="Inside the urcut barbershop" /><span>THE URCUT SHOP · SHOREDITCH</span></div>
          </div>
        </div>

        <form className="booking-layout" onSubmit={makeBooking}>
          <div className="booking-choices">
            <div className="booking-step">
              <div className="step-title"><span>01</span><h3>Choose your service</h3></div>
              <div className="service-list">
                {services.map((item) => (
                  <button type="button" className={`service-option ${service.name === item.name ? 'selected' : ''}`} key={item.name} onClick={() => setService(item)}>
                    <span className="radio-mark"><Check size={12} /></span>
                    <span className="service-copy"><strong>{item.name}</strong><small>{item.description}</small></span>
                    <span className="service-meta"><small>{item.category}</small><small><Clock3 size={12} /> {item.duration}</small><strong>${item.price}</strong></span>
                  </button>
                ))}
              </div>
            </div>

            <div className="booking-step barber-step">
              <div className="step-title"><span>02</span><h3>Choose your barber</h3></div>
              <div className="barber-list">
                {barbers.map((person) => (
                  <button type="button" className={`barber-option ${barber.name === person.name ? 'selected' : ''}`} key={person.name} onClick={() => setBarber(person)} aria-pressed={barber.name === person.name}>
                    {person.image ? <img src={person.image} alt="" /> : <span className="barber-initials">{person.name.split(' ').map((part) => part[0]).join('')}</span>}
                    <span><strong>{person.name.split(' ')[0]}</strong><small>{person.title}</small></span>
                    <span className="barber-check"><Check size={11} /></span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="booking-step appointment-step">
            <div className="step-title"><span>03</span><h3>Find a time</h3></div>
            <div className="date-list" aria-label="Choose a date">
              {dates.map((date, index) => (
                <button type="button" className={`date-option ${selectedDate === index ? 'selected' : ''}`} key={`${date.day}-${date.month}`} onClick={() => setSelectedDate(index)}>
                  <small>{date.weekday}</small><strong>{date.day}</strong><small>{date.month}</small>
                </button>
              ))}
            </div>
            <div className="time-grid" aria-label="Choose a time">
              {timeSlots.map((time, index) => (
                <button type="button" className={`time-option ${selectedTime === time ? 'selected' : ''} ${index === 3 ? 'unavailable' : ''}`} key={time} disabled={index === 3} onClick={() => setSelectedTime(time)}>{time}</button>
              ))}
            </div>
            <div className="contact-fields">
              <label>Your name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Name" autoComplete="name" required /></label>
              <label>Email address<input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="you@example.com" autoComplete="email" required /></label>
            </div>
            <div className="booking-summary"><span>{service.name} <i>with {barber.name.split(' ')[0]}</i></span><strong>${service.price}</strong></div>
            <button type="submit" className="button button-light submit-button">{activeAccount?.email === email.trim().toLowerCase() ? 'Confirm appointment' : 'Continue to account'} <ArrowRight size={16} /></button>
            <Link className="booking-history-link" to="/history"><History size={14} /> History <ArrowUpRight size={13} /></Link>
            <p className="no-payment">No payment now. Just good hair, later.</p>
          </div>
        </form>
      </section>

      <section className="craft-section" aria-labelledby="craft-title">
        <div className="craft-heading"><p className="eyebrow"><span className="section-number">02</span> THE CRAFT, UP CLOSE</p><h2 id="craft-title">Good work.<br /><span>No shortcuts.</span></h2></div>
        <div className="craft-grid">
          <article className="craft-card haircut-card">
            <img src={media.haircut} alt="A barber carefully shaping a client's fade" loading="lazy" />
            <div className="craft-caption"><span>01 / THE FINISH</span><h3>Sharp where it counts.</h3><p>Clean fades, careful edges, and a cut that grows out right.</p></div>
          </article>
          <article className="craft-card motion-card">
            <video autoPlay muted loop playsInline poster={media.tools} aria-hidden="true"><source src={media.craftVideo} type="video/mp4" /></video>
            <div className="craft-caption"><span>02 / THE RITUAL</span><h3>Take your time.</h3><p>Good tools. Steady hands. Space to settle in.</p></div>
          </article>
        </div>
        <div className="marcus-feature"><img src={media.marcus} alt="Marcus, urcut master barber" loading="lazy" /><div><p className="eyebrow">YOUR BARBER · SHOREDITCH</p><h3>Meet Marcus.</h3><p>Master barber, good listener, and the steady hand behind your next great cut.</p><a href="#book">Book with Marcus <ArrowUpRight size={14} /></a></div><span className="marcus-number">01 / 03</span></div>
      </section>

      <section className="shop-section" id="shop">
        <div className="shop-topline"><span>02 / A LITTLE ABOUT US</span><span>WALK IN CURIOUS. WALK OUT YOURSELF.</span></div>
        <div className="manifesto">
          <h2>We believe a good cut is <span>never just a haircut.</span> It’s a moment to slow down, a proper conversation, and a little more <span>you in the mirror.</span></h2>
          <div className="manifesto-aside"><span className="big-star">✳</span><p>No scripts. No rush. Just thoughtful barbering and a chair with your name on it.</p><a href="#book">Come on in <ArrowUpRight size={14} /></a></div>
        </div>
        <div className="shop-bottom">
          <div className="shop-stat"><strong>4.9<span>/5</span></strong><p>From 800+ good people</p><div className="rating-stars">★★★★★</div></div>
          <div className="shop-stat"><strong>3</strong><p>Barbers, one easygoing shop</p></div>
          <div className="shop-stat"><strong>7<span> days</span></strong><p>Here when you need a reset</p></div>
          <a className="shop-address" href="#book"><span>FIND THE SHOP</span><strong>24 Redchurch St<br />London, E2 7DP</strong><ArrowUpRight size={18} /></a>
        </div>
      </section>

      <footer className="site-footer"><a className="wordmark" href="#top" aria-label="urcut home"><img src={media.logo} alt="urcut" /></a><span>GOOD HAIR IS A GOOD PLACE TO START.</span><a href="#top">BACK TO TOP ↑</a><small>© 2026 URCUT BARBERSHOP</small></footer>

      {confirmed && confirmedBooking && (
        <div className="modal-backdrop" role="presentation" onClick={() => setConfirmed(false)}>
          <section className="confirmation-modal" role="dialog" aria-modal="true" aria-labelledby="confirmation-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" aria-label="Close confirmation" onClick={() => setConfirmed(false)}><X size={19} /></button>
            <div className="confirmation-icon"><Check size={22} /></div>
            <p className="eyebrow">YOU’RE IN THE BOOK</p>
            <h2 id="confirmation-title">See you soon,<br /><span>{confirmedBooking.name.split(' ')[0]}.</span></h2>
            <p className="confirmation-detail">{confirmedBooking.serviceName} · ${confirmedBooking.price}<br />with {confirmedBooking.barberName}<br />{confirmedBooking.dateLabel} · {confirmedBooking.time}<br />urcut, 24 Redchurch St</p>
            <p className="confirmation-email">Demo booking under {confirmedBooking.email}.</p>
            <button className="button button-dark modal-done" onClick={() => setConfirmed(false)}>Lovely, thanks <ArrowRight size={16} /></button>
            <small className="demo-note">DEMO BOOKING · NO APPOINTMENT WAS ACTUALLY MADE</small>
          </section>
        </div>
      )}
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/barbers" element={<BarbersPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App