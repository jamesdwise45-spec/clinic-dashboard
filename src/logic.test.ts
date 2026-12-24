import { days, orders } from './data'
import { findOrders, nextStage, percentChange, readableText, summarize } from './logic'

test('summarize adds the last days and compares them with the days before', () => {
  const list = [10, 10, 20, 10].map((n, i) => ({ date: `2026-01-0${i + 1}`, orders: n, sales: n * 5 }))
  const result = summarize(list, 2)
  expect(result.orders).toEqual({ value: 30, change: 50 })
  expect(result.sales).toEqual({ value: 150, change: 50 })
  expect(result.average).toEqual({ value: 5, change: 0 })
})

test('percent change is empty when there is nothing to compare with', () => {
  expect(percentChange(5, 0)).toBeNull()
})

test('there are two full 30-day periods of sample data', () => {
  expect(days).toHaveLength(60)
  expect(days.at(-1)?.date).toBe('2026-12-23')
})

test('orders can be found by filter and by any word', () => {
  expect(findOrders(orders, 'Needs help', '')).toHaveLength(3)
  expect(findOrders(orders, 'All', ' #2058 ')[0].patient).toBe('Rosa Whitlock')
  expect(findOrders(orders, 'Shipped', 'nadia')).toHaveLength(0)
})

test('a delivered order has no next stage', () => {
  expect(nextStage('Pharmacy')).toBe('Shipped')
  expect(nextStage('Delivered')).toBeUndefined()
})

test('button text stays readable on dark and light brand colors', () => {
  expect(readableText('#1f6b57')).toBe('#ffffff')
  expect(readableText('#f0b13c')).toBe('#14201e')
})
