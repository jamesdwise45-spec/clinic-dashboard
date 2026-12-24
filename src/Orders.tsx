import { useState } from 'react'
import type { Change } from './App'
import { Bottle } from './Bottle'
import { PLAN_COLORS, STAGES, type Order } from './data'
import { findOrders, money, shortDate, type Filter } from './logic'
import { OrderPanel } from './OrderPanel'
import { Button, Choice, StageCapsule } from './ui'

const FILTERS: Filter[] = ['All', 'Needs help', ...STAGES]

type Props = {
  orders: Order[]
  filter: Filter
  onFilter: (filter: Filter) => void
  onChange: (before: Order, part: Partial<Order>, message: string) => void
  lastChange: Change | null
  onUndo: () => void
}

export function Orders({ orders, filter, onFilter, onChange, lastChange, onUndo }: Props) {
  const [search, setSearch] = useState('')
  const [openId, setOpenId] = useState<number | null>(null)
  const shown = findOrders(orders, filter, search)
  const open = orders.find((order) => order.id === openId)

  return (
    <>
      <div className="page-head">
        <h1>Orders</h1>
        <input type="search" aria-label="Search orders" placeholder="Search name, plan or order number" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <div className="filters">
        <Choice label="Show orders" name="filter" options={FILTERS} value={filter} onChange={onFilter} />
      </div>

      <section className="card orders" aria-label="Order list">
        {shown.length === 0 ? (
          <div className="message">
            <h2>No orders match</h2>
            <p>Try a different name, or clear the search and filter.</p>
            <Button onClick={() => { onFilter('All'); setSearch('') }}>Show all orders</Button>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th scope="col">Patient</th>
                <th scope="col" className="wide">Plan</th>
                <th scope="col">Stage</th>
                <th scope="col" className="wide">Placed</th>
                <th scope="col" className="wide number">Price</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((order) => (
                <tr key={order.id}>
                  <td>
                    <div className="who">
                      <Bottle color={PLAN_COLORS[order.plan]} />
                      <div>
                        <button type="button" className="row-button" onClick={() => setOpenId(order.id)}>
                          {order.patient}
                        </button>
                        <span className="quiet">#{order.id}<span className="narrow">{order.plan}</span></span>
                      </div>
                    </div>
                  </td>
                  <td className="wide">{order.plan}</td>
                  <td>
                    <StageCapsule stage={order.stage} problem={!!order.problem} />
                    {order.problem && <span className="problem">{order.problem}</span>}
                  </td>
                  <td className="wide">{shortDate(order.placed)}</td>
                  <td className="wide number">{money(order.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {open && (
        <OrderPanel
          order={open}
          onChange={onChange}
          message={lastChange?.before.id === open.id ? lastChange.message : ''}
          onUndo={onUndo}
          onClose={() => setOpenId(null)}
        />
      )}
    </>
  )
}
