import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, UserRound } from 'lucide-react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import PageNavigation from './PageNavigation'
import { getPendingBooking, registerDemoAccount, signInDemoAccount } from './auth'

const shopImage = new URL('../images/shop-interior.webp', import.meta.url).href
const shopLogo = new URL('../images/urcut-logo.webp', import.meta.url).href

function AuthPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const isBookingFlow = searchParams.get('next') === 'booking'
  const [mode, setMode] = useState<'login' | 'signup'>(searchParams.get('mode') === 'login' ? 'login' : 'signup')
  const [name, setName] = useState(() => getPendingBooking()?.name ?? '')
  const [email, setEmail] = useState(() => getPendingBooking()?.email ?? '')
  const [message, setMessage] = useState('')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const account = mode === 'signup'
      ? registerDemoAccount(name, email)
      : signInDemoAccount(email)

    if (!account) {
      setMessage(mode === 'signup'
        ? 'An account already uses this email. Sign in instead.'
        : 'No urcut account found for that email. Create a new account first.')
      return
    }

    const destination = isBookingFlow && getPendingBooking()
      ? '/?booking=confirmed'
      : searchParams.get('next') === 'history'
        ? '/history'
        : '/'
    navigate(destination, { replace: true })
  }

  return (
    <main className="auth-page">
      <section className="auth-visual" aria-label="Inside the urcut barbershop">
        <img src={shopImage} alt="The urcut barbershop interior" />
        <div className="auth-visual-content">
          <Link className="auth-brand" to="/" aria-label="Back to urcut home">
            <img src={shopLogo} alt="" />
            <span>urcut<small>BARBER STUDIO</small></span>
          </Link>
          <div className="auth-visual-copy">
            <p className="eyebrow"><span className="status-dot" /> A GOOD CUT STARTS HERE</p>
            <h1>Your chair.<br /><span>Your time.</span></h1>
            <p>Thoughtful barbering, familiar faces, and a little time for yourself.</p>
          </div>
          <div className="auth-visual-footer"><span>URCUT · SHOREDITCH</span><span>51°30' N — LONDON</span></div>
        </div>
      </section>

      <section className="auth-form-panel">
        <div className="auth-topbar"><Link className="auth-back" to="/"><ArrowLeft size={15} /> Back to home</Link><PageNavigation active="account" tone="light" /></div>
        <div className="auth-form-wrap">
          <div className="auth-kicker"><UserRound size={15} /><span>YOUR URCUT ACCOUNT</span></div>
          <div className="auth-mode-switch" role="group" aria-label="Choose account action">
            <button type="button" className={mode === 'login' ? 'active' : ''} aria-pressed={mode === 'login'} onClick={() => { setMode('login'); setMessage('') }}>Log in</button>
            <button type="button" className={mode === 'signup' ? 'active' : ''} aria-pressed={mode === 'signup'} onClick={() => { setMode('signup'); setMessage('') }}>New customer</button>
          </div>
          <p className="eyebrow auth-step-label">{mode === 'signup' ? 'FIRST TIME AT URCUT?' : 'GOOD TO HAVE YOU BACK'}</p>
          <h2>{mode === 'signup' ? 'Make yourself at home.' : 'Welcome back.'}</h2>
          <p className="auth-intro">{mode === 'signup'
            ? 'Create your profile to save your details and finish booking your chair.'
            : 'Enter the email you used to create your urcut profile.'}</p>

          <form className="auth-form" onSubmit={submit}>
            {mode === 'signup' && (
              <label>Your name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Name" autoComplete="name" required /></label>
            )}
            <label>Email address<input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="you@example.com" autoComplete="email" required /></label>
            {message && <p className="auth-message" role="alert">{message}</p>}
            <button className="auth-submit" type="submit">{mode === 'signup' ? 'Create demo account' : 'Continue with email'}<ArrowRight size={16} /></button>
          </form>

          <div className="auth-demo-note"><Check size={14} /><p>Demo account only. Your profile stays in this browser; no password, email, or payment is sent to a server.</p></div>
          <p className="auth-mode-prompt">{mode === 'signup' ? 'Already a customer?' : 'New around here?'}{' '}
            <button type="button" onClick={() => { setMode(mode === 'signup' ? 'login' : 'signup'); setMessage('') }}>{mode === 'signup' ? 'Log in' : 'Create an account'} <ArrowUpRight size={13} /></button>
          </p>
        </div>
        <p className="auth-legal">© 2026 URCUT BARBERSHOP <span>·</span> GOOD HAIR, NO GUESSWORK</p>
      </section>
    </main>
  )
}

export default AuthPage