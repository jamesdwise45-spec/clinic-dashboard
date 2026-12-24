// Everything in this file is made up. No real clinic, patient or order.

export const STAGES = ['Ordered', 'Clinician review', 'Pharmacy', 'Shipped', 'Delivered'] as const
export type Stage = (typeof STAGES)[number]

export type Order = {
  id: number
  patient: string
  city: string
  plan: string
  price: number
  placed: string // YYYY-MM-DD
  stage: Stage
  problem?: string // set when a person at the clinic has to step in
}

export const PLAN_COLORS: Record<string, string> = {
  'Skin plan': '#e0683f',
  'Sleep plan': '#7f62b8',
  'Hair plan': '#2f9278',
  'Allergy plan': '#e5a52d',
}

export type Day = { date: string; orders: number; sales: number }

export const orders: Order[] = [
  { id: 2061, patient: 'Nadia Brandt', city: 'Tampa, FL', plan: 'Skin plan', price: 48, placed: '2026-12-23', stage: 'Ordered' },
  { id: 2060, patient: 'Theo Marsh', city: 'Dayton, OH', plan: 'Sleep plan', price: 39, placed: '2026-12-23', stage: 'Clinician review', problem: 'Intake form is missing an answer' },
  { id: 2059, patient: 'Imani Cole', city: 'Macon, GA', plan: 'Allergy plan', price: 29, placed: '2026-12-23', stage: 'Clinician review' },
  { id: 2058, patient: 'Rosa Whitlock', city: 'Reno, NV', plan: 'Hair plan', price: 54, placed: '2026-12-22', stage: 'Pharmacy' },
  { id: 2057, patient: 'Owen Pacheco', city: 'Boise, ID', plan: 'Skin plan', price: 48, placed: '2026-12-22', stage: 'Pharmacy', problem: 'Pharmacy needs a full street address' },
  { id: 2056, patient: 'Grace Lindqvist', city: 'Duluth, MN', plan: 'Sleep plan', price: 39, placed: '2026-12-22', stage: 'Pharmacy' },
  { id: 2055, patient: 'Marcus Teague', city: 'Mobile, AL', plan: 'Allergy plan', price: 29, placed: '2026-12-21', stage: 'Shipped' },
  { id: 2054, patient: 'Priya Hale', city: 'Fresno, CA', plan: 'Hair plan', price: 54, placed: '2026-12-21', stage: 'Shipped' },
  { id: 2053, patient: 'Jonah Reyes', city: 'Tulsa, OK', plan: 'Skin plan', price: 48, placed: '2026-12-20', stage: 'Shipped', problem: 'Package has not moved in two days' },
  { id: 2052, patient: 'Elena Voss', city: 'Salem, OR', plan: 'Sleep plan', price: 39, placed: '2026-12-19', stage: 'Delivered' },
  { id: 2051, patient: 'Caleb Norwood', city: 'Erie, PA', plan: 'Hair plan', price: 54, placed: '2026-12-19', stage: 'Delivered' },
  { id: 2050, patient: 'Yusuf Adler', city: 'Provo, UT', plan: 'Allergy plan', price: 29, placed: '2026-12-18', stage: 'Delivered' },
]

// 60 days of totals ending December 23, 2026: a slow climb, quieter weekends, a little wobble.
export const days: Day[] = Array.from({ length: 60 }, (_, i) => {
  const date = new Date(Date.UTC(2026, 9, 25 + i))
  const weekend = date.getUTCDay() === 0 || date.getUTCDay() === 6
  const count = Math.round((34 + i * 0.4 + 5 * Math.sin(i * 1.7) + 3 * Math.cos(i * 0.6)) * (weekend ? 0.7 : 1))
  return { date: date.toISOString().slice(0, 10), orders: count, sales: count * (42 + (i % 5)) }
})
