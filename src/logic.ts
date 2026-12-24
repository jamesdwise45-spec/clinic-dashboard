import { STAGES, type Day, type Order, type Stage } from './data'

/** Add up the last `length` days and compare them with the same number of days before that. */
export function summarize(days: Day[], length: number) {
  const now = days.slice(-length)
  const before = days.slice(-length * 2, -length)
  const add = (list: Day[], key: 'orders' | 'sales') => list.reduce((sum, day) => sum + day[key], 0)
  const orders = add(now, 'orders')
  const sales = add(now, 'sales')
  const oldOrders = add(before, 'orders')
  const oldSales = add(before, 'sales')
  return {
    orders: { value: orders, change: percentChange(orders, oldOrders) },
    sales: { value: sales, change: percentChange(sales, oldSales) },
    average: {
      value: orders ? sales / orders : 0,
      change: percentChange(orders ? sales / orders : 0, oldOrders ? oldSales / oldOrders : 0),
    },
  }
}

/** Whole-number percent change, or null when there is nothing to compare with. */
export function percentChange(now: number, before: number) {
  return before === 0 ? null : Math.round(((now - before) / before) * 100)
}

export function nextStage(stage: Stage): Stage | undefined {
  return STAGES[STAGES.indexOf(stage) + 1]
}

export type Filter = 'All' | 'Needs help' | Stage

export function findOrders(orders: Order[], filter: Filter, search: string) {
  const words = search.trim().toLowerCase()
  return orders.filter((order) => {
    const inFilter = filter === 'All' || (filter === 'Needs help' ? !!order.problem : order.stage === filter)
    const text = `#${order.id} ${order.patient} ${order.plan} ${order.city}`.toLowerCase()
    return inFilter && text.includes(words)
  })
}

/** Pick dark or white text, whichever is easier to read on this background (WCAG contrast). */
export function readableText(background: string) {
  const light = brightness(background)
  const withWhite = 1.05 / (light + 0.05)
  const withDark = (light + 0.05) / (brightness('#14201e') + 0.05)
  return withWhite >= withDark ? '#ffffff' : '#14201e'
}

function brightness(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const part = parseInt(hex.slice(i, i + 2), 16) / 255
    return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export const money = (value: number, cents = false) =>
  value.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 })

export const shortDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
