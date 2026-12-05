import { ArrowRight, ArrowUpRight, CalendarDays, Clock3, History, UserRound } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageNavigation from './PageNavigation'
import { getActiveDemoAccount, getDemoBookingHistory, updateDemoBookingStatus } from './auth'
import type { BookingHistoryEntry } from './auth'
import './history.css'

const logo = new URL('../images/urcut-logo.webp', import.meta.url).href
type HistoryFilter = 'all' | 'upcoming' | 'needs-update' | 'done' | 'missed'

function getStatus(entry: BookingHistoryEntry): HistoryFilter {
  if (entry.status === 'done' || entry.status === 'missed') return entry.status
  return new Date(entry.appointmentAt).getTime() > Date.now() ? 'upcoming' : 'needs-update'
}

function HistoryPage() {
  const account = getActiveDemoAccount()
  const [entries, setEntries] = useState(() => account ? getDemoBookingHistory(account.email) : [])
  const [filter, setFilter] = useState<HistoryFilter>('all')
  const filteredEntries = entries.filter((entry) => filter === 'all' || getStatus(entry) === filter)

  const updateStatus = (entry: BookingHistoryEntry, status: 'done' | 'missed') => {
    if (!account) return
    updateDemoBookingStatus(account.email, entry.id, status)
    setEntries(getDemoBookingHistory(account.email))
  }

  return (
    <main className="history-page">
      <header className="history-header">
        <Link className="history-brand" to="/" aria-label="urcut home"><img src={logo} alt="" /><span>urcut<small>BARBER STUDIO</small></span></Link>
        <PageNavigation active="history" />
      </header>

      <section className="history-intro">
        <p className="history-eyebrow"><History size={15} /> BOOKING HISTORY</p>
        <div className="history-intro-row">
          <div><h1>Your visits.<br /><span>All in one place.</span></h1><p>Appointments, the service you chose, and who took the chair.</p></div>
          {account && <div className="history-account"><UserRound size={16} /><span><small>PROFILE</small><strong>{account.name}</strong><small>{account.email}</small></span></div>}
        </div>
      </section>

      <section className="history-content" aria-label="Your booking history">
        {!account ? (
          <div className="history-empty">
            <p className="history-eyebrow">YOUR HISTORY IS PRIVATE TO YOUR PROFILE</p>
            <h2>Sign in to see your bookings.</h2>
            <p>Use the email connected to your urcut account to view its appointment history.</p>
            <Link className="history-primary-button" to="/login?mode=login&next=history">Log in <ArrowRight size={15} /></Link>
            <Link className="history-secondary-link" to="/login?mode=signup&next=history">New customer? Create an account <ArrowUpRight size={13} /></Link>
          </div>
        ) : entries.length === 0 ? (
          <div className="history-empty">
            <p className="history-eyebrow">NO VISITS ON FILE YET</p>
            <h2>Your next cut starts here.</h2>
            <p>Once you confirm an appointment, its details will appear here under this profile.</p>
            <Link className="history-primary-button" to="/#book">Book a chair <ArrowRight size={15} /></Link>
          </div>
        ) : (
          <>
            <div className="history-list-heading"><div><p className="history-eyebrow">{entries.length} {entries.length === 1 ? 'APPOINTMENT' : 'APPOINTMENTS'}</p><h2>Recent activity</h2></div><p>Demo history · saved in this browser</p></div>
            <div className="history-filters" aria-label="Filter appointments">
              {(['all', 'upcoming', 'needs-update', 'done', 'missed'] as const).map((status) => (
                <button type="button" className={filter === status ? 'active' : ''} aria-pressed={filter === status} key={status} onClick={() => setFilter(status)}>
                  {status === 'all' ? 'All' : status === 'needs-update' ? 'Needs update' : status === 'done' ? 'Done' : `${status[0].toUpperCase()}${status.slice(1)}`}
                </button>
              ))}
            </div>
            <div className="history-list">
              {filteredEntries.map((entry) => {
                const status = getStatus(entry)
                return (
                <article className="history-entry" key={entry.id}>
                  <div className="history-entry-date"><CalendarDays size={15} /><span>{entry.dateLabel}<small><Clock3 size={11} /> {entry.time}</small></span></div>
                  <div className="history-entry-service"><span>SERVICE</span><strong>{entry.serviceName}</strong></div>
                  <div className="history-entry-barber"><span>BARBER</span><strong>{entry.barberName}</strong></div>
                  <div className="history-entry-payment"><span>PAYMENT · DEMO</span><strong>${entry.price}</strong><small>{entry.paymentNote}</small></div>
                  <div className={`history-entry-status status-${status}`}><span>{status === 'needs-update' ? 'NEEDS VISIT UPDATE' : status.replace('-', ' ').toUpperCase()}</span>
                    {status === 'needs-update' && <div><button type="button" onClick={() => updateStatus(entry, 'done')}>Mark done</button><button type="button" onClick={() => updateStatus(entry, 'missed')}>Mark missed</button></div>}
                  </div>
                </article>
                )
              })}
              {filteredEntries.length === 0 && <p className="history-filter-empty">No {filter === 'needs-update' ? 'appointments need an update' : `${filter} appointments`}.</p>}
            </div>
          </>
        )}
      </section>

      <footer className="history-footer"><Link className="history-brand" to="/" aria-label="urcut home"><img src={logo} alt="" /><span>urcut<small>BARBER STUDIO</small></span></Link><span>NO PAYMENT IS PROCESSED · DEMO HISTORY ONLY</span><Link to="/#book">BOOK A CHAIR <ArrowUpRight size={13} /></Link></footer>
    </main>
  )
}

export default HistoryPage