import { days, orders, type Day, type Order } from './data'

export type Dashboard = { orders: Order[]; days: Day[] }

let retried = false

// Stands in for a real server. It waits a moment, then answers.
// Add ?fail to the address to see what the page does when the server is down.
export function loadDashboard(): Promise<Dashboard> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (new URLSearchParams(window.location.search).has('fail') && !retried) {
        retried = true
        reject(new Error('The server did not answer'))
      } else resolve({ orders, days })
    }, 500)
  })
}
