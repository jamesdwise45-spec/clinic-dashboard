import { useEffect, useState } from 'react'
import { loadDashboard, type Dashboard } from './api'
import type { Order } from './data'
import type { Filter } from './logic'
import { Orders } from './Orders'
import { Overview } from './Overview'
import { Storefront } from './Storefront'
import { Button } from './ui'

const PAGES = ['overview', 'orders', 'storefront'] as const
type Page = (typeof PAGES)[number]

/** What we need to describe the last change, and to undo it. */
export type Change = { before: Order; message: string }

const NOTICE = 'Sample project. The clinic, patients and orders are made up.'

const SUN = 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 1v2M12 21v2M1 12h2M21 12h2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4'
const MOON = 'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z'

const icons: Record<Page, string> = {
  overview: 'M4 20V11M10 20V4M16 20v-7M22 20V8',
  orders: 'M4 8l9-4 9 4v10l-9 4-9-4zM4 8l9 4 9-4M13 12v10',
  storefront: 'M4 10v11h18V10M3 10l2-6h16l2 6zM10 21v-6h6v6',
}

const pageFromAddress = (): Page => PAGES.find((page) => `#${page}` === window.location.hash) ?? 'overview'

export function App() {
  const [page, setPage] = useState<Page>(pageFromAddress)
  const [theme, setTheme] = useState(document.documentElement.dataset.theme ?? 'dark')
  const [dashboard, setDashboard] = useState<Dashboard | null>(null)
  const [failed, setFailed] = useState(false)
  const [filter, setFilter] = useState<Filter>('All')
  const [lastChange, setLastChange] = useState<Change | null>(null)

  function load() {
    setFailed(false)
    loadDashboard().then(setDashboard, () => setFailed(true))
  }
  useEffect(load, [])

  // Keep the page in the address bar, so refresh and the back button work.
  useEffect(() => {
    const update = () => setPage(pageFromAddress())
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Private browsing can block saving. The theme still works for this visit.
    }
  }, [theme])

  /** Swap one order in the list for a new version of it. */
  function replaceOrder(updated: Order) {
    setDashboard((old) => old && { ...old, orders: old.orders.map((order) => (order.id === updated.id ? updated : order)) })
  }

  function changeOrder(before: Order, part: Partial<Order>, message: string) {
    replaceOrder({ ...before, ...part })
    setLastChange({ before, message })
  }

  function undo() {
    if (lastChange) replaceOrder(lastChange.before)
    setLastChange(null)
  }

  return (
    <div className="shell">
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>
        Skip to content
      </a>
      <header className="side">
        <p className="brand">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <rect x="2" y="9" width="28" height="14" rx="7" className="brand-a" />
            <path d="M16 9h7a7 7 0 0 1 0 14h-7z" className="brand-b" />
          </svg>
          Maplewick
        </p>
        <nav aria-label="Pages">
          {PAGES.map((name) => (
            <a key={name} href={`#${name}`} aria-current={page === name ? 'page' : undefined}>
              <svg viewBox="0 0 26 26" aria-hidden="true"><path d={icons[name]} /></svg>
              {name[0].toUpperCase() + name.slice(1)}
            </a>
          ))}
        </nav>
        <div className="side-end">
          <p>{NOTICE}</p>
          <button type="button" className="daynight" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={theme === 'dark' ? SUN : MOON} />
            </svg>
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
      </header>

      <main id="main" tabIndex={-1} key={page}>
        {page === 'storefront' ? (
          <Storefront />
        ) : failed ? (
          <section className="message" role="alert">
            <h1>We couldn't load your orders</h1>
            <p>Nothing was lost. Check your connection, then try again.</p>
            <Button kind="main" onClick={load}>Try again</Button>
          </section>
        ) : !dashboard ? (
          <Loading />
        ) : page === 'orders' ? (
          <Orders filter={filter} onFilter={setFilter} orders={dashboard.orders} onChange={changeOrder} lastChange={lastChange} onUndo={undo} />
        ) : (
          <Overview {...dashboard} onPick={setFilter} />
        )}
        <p className="phone-notice">{NOTICE}</p>
      </main>
    </div>
  )
}

/** Grey shapes in the same places as the real content, so nothing jumps when it arrives. */
function Loading() {
  return (
    <div className="loading" role="status">
      <span className="hidden">Loading orders</span>
      <i /><i /><i /><i />
    </div>
  )
}
