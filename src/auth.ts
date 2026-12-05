export interface DemoAccount {
  name: string
  email: string
}

export interface PendingBooking {
  id: string
  serviceName: string
  price: number
  barberName: string
  dateLabel: string
  appointmentAt: string
  time: string
  name: string
  email: string
}

export interface BookingHistoryEntry extends PendingBooking {
  recordedAt: string
  paymentNote: string
  status: 'upcoming' | 'done' | 'missed'
}

const accountsKey = 'urcut-demo-accounts'
const activeAccountKey = 'urcut-demo-account'
const pendingBookingKey = 'urcut-pending-booking'
const bookingHistoryKey = 'urcut-demo-booking-history'

function readAccounts(): DemoAccount[] {
  try {
    const accounts: unknown = JSON.parse(localStorage.getItem(accountsKey) ?? '[]')
    return Array.isArray(accounts) ? accounts as DemoAccount[] : []
  } catch {
    return []
  }
}

export function getActiveDemoAccount(): DemoAccount | null {
  try {
    const account: unknown = JSON.parse(sessionStorage.getItem(activeAccountKey) ?? 'null')
    if (typeof account === 'object' && account !== null && 'name' in account && 'email' in account) {
      return account as DemoAccount
    }
  } catch {
    return null
  }
  return null
}

export function registerDemoAccount(name: string, email: string): DemoAccount | null {
  const accounts = readAccounts()
  const normalizedEmail = email.trim().toLowerCase()

  if (accounts.some((account) => account.email === normalizedEmail)) return null

  const account = { name: name.trim(), email: normalizedEmail }
  localStorage.setItem(accountsKey, JSON.stringify([...accounts, account]))
  sessionStorage.setItem(activeAccountKey, JSON.stringify(account))
  return account
}

export function getDemoAccountByEmail(email: string): DemoAccount | null {
  return readAccounts().find((account) => account.email === email.trim().toLowerCase()) ?? null
}

export function signInDemoAccount(email: string): DemoAccount | null {
  const account = getDemoAccountByEmail(email)
  if (!account) return null

  sessionStorage.setItem(activeAccountKey, JSON.stringify(account))
  return account
}

export function savePendingBooking(booking: PendingBooking): void {
  sessionStorage.setItem(pendingBookingKey, JSON.stringify(booking))
}

export function getPendingBooking(): PendingBooking | null {
  try {
    const booking: unknown = JSON.parse(sessionStorage.getItem(pendingBookingKey) ?? 'null')
    if (typeof booking === 'object' && booking !== null && 'serviceName' in booking && 'dateLabel' in booking) {
      return booking as PendingBooking
    }
  } catch {
    return null
  }
  return null
}

export function clearPendingBooking(): void {
  sessionStorage.removeItem(pendingBookingKey)
}

export function recordDemoBooking(booking: PendingBooking): void {
  try {
    const entries = JSON.parse(localStorage.getItem(bookingHistoryKey) ?? '[]') as BookingHistoryEntry[]
    if (entries.some((entry) => entry.id === booking.id)) return

    const entry: BookingHistoryEntry = {
      ...booking,
      email: booking.email.trim().toLowerCase(),
      recordedAt: new Date().toISOString(),
      paymentNote: 'Simulated amount · no charge processed',
      status: 'upcoming',
    }
    localStorage.setItem(bookingHistoryKey, JSON.stringify([...entries, entry]))
  } catch {
    const entry: BookingHistoryEntry = {
      ...booking,
      email: booking.email.trim().toLowerCase(),
      recordedAt: new Date().toISOString(),
      paymentNote: 'Simulated amount · no charge processed',
      status: 'upcoming',
    }
    localStorage.setItem(bookingHistoryKey, JSON.stringify([entry]))
  }
}

export function getDemoBookingHistory(email: string): BookingHistoryEntry[] {
  try {
    const entries: unknown = JSON.parse(localStorage.getItem(bookingHistoryKey) ?? '[]')
    if (!Array.isArray(entries)) return []
    const normalizedEmail = email.trim().toLowerCase()
    return (entries as BookingHistoryEntry[])
      .filter((entry) => entry.email?.toLowerCase() === normalizedEmail)
      .sort((left, right) => right.recordedAt.localeCompare(left.recordedAt))
  } catch {
    return []
  }
}

export function updateDemoBookingStatus(email: string, id: string, status: 'done' | 'missed'): void {
  try {
    const entries = JSON.parse(localStorage.getItem(bookingHistoryKey) ?? '[]') as BookingHistoryEntry[]
    const normalizedEmail = email.trim().toLowerCase()
    const updatedEntries = entries.map((entry) => (
      entry.id === id && entry.email.toLowerCase() === normalizedEmail
        ? { ...entry, status }
        : entry
    ))
    localStorage.setItem(bookingHistoryKey, JSON.stringify(updatedEntries))
  } catch {
    return
  }
}