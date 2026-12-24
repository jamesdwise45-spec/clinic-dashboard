import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { App } from './App'

afterEach(() => { cleanup(); localStorage.clear(); window.location.hash = '' })

test('moving an order forward can be undone', async () => {
  window.location.hash = '#orders'
  render(<App />)
  const user = userEvent.setup()
  await user.click(await screen.findByRole('button', { name: 'Rosa Whitlock' }))
  const panel = within(screen.getByRole('dialog'))
  await user.click(panel.getByRole('button', { name: 'Move to Shipped' }))
  expect(panel.getByRole('status')).toHaveTextContent('Moved to Shipped')
  await user.click(panel.getByRole('button', { name: 'Undo' }))
  expect(panel.getByRole('button', { name: 'Move to Shipped' })).toBeInTheDocument()
})

test('a stuck order has to be fixed before it can move', async () => {
  window.location.hash = '#orders'
  render(<App />)
  const user = userEvent.setup()
  await user.click(await screen.findByRole('button', { name: 'Owen Pacheco' }))
  const panel = within(screen.getByRole('dialog'))
  expect(panel.queryByRole('button', { name: 'Move to Shipped' })).toBeNull()
  await user.click(panel.getByRole('button', { name: 'Mark as fixed' }))
  expect(panel.getByRole('button', { name: 'Move to Shipped' })).toBeInTheDocument()
})

test('a search with no matches offers a way back', async () => {
  window.location.hash = '#orders'
  render(<App />)
  const user = userEvent.setup()
  await user.type(await screen.findByRole('searchbox'), 'zzz')
  await user.click(screen.getByRole('button', { name: 'Show all orders' }))
  expect(screen.getByRole('button', { name: 'Nadia Brandt' })).toBeInTheDocument()
})

test('a stop on the street opens the orders waiting there', async () => {
  render(<App />)
  const user = userEvent.setup()
  await user.click(await screen.findByRole('link', { name: /Pharmacy/ }))
  expect(await screen.findByRole('radio', { name: 'Pharmacy' })).toBeChecked()
  expect(screen.getByRole('button', { name: 'Rosa Whitlock' })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Nadia Brandt' })).toBeNull()
})

test('the chart can be read with the arrow keys', async () => {
  render(<App />)
  const user = userEvent.setup()
  const chart = await screen.findByRole('group', { name: /bar chart/ })
  chart.focus()
  await user.keyboard('{End}')
  expect(chart).toHaveTextContent('Dec 23:')
})

test('the storefront preview follows the form', async () => {
  window.location.hash = '#storefront'
  render(<App />)
  const user = userEvent.setup()
  const headline = screen.getByLabelText(/Headline/)
  await user.clear(headline)
  await user.type(headline, 'Hello there')
  expect(screen.getByRole('heading', { name: 'Hello there' })).toBeInTheDocument()
})
