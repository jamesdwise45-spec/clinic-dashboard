import { useState } from 'react'
import { Chart } from './Chart'
import { STAGES, type Day, type Order } from './data'
import { money, summarize } from './logic'
import { Choice, StageCapsule } from './ui'

export function Overview({ orders, days }: { orders: Order[]; days: Day[] }) {
  const [range, setRange] = useState<'7 days' | '30 days'>('30 days')
  const length = range === '7 days' ? 7 : 30
  const totals = summarize(days, length)
  const stuck = orders.filter((order) => order.problem)

  return (
    <>
      <div className="page-head">
        <h1>Overview</h1>
        <Choice label="Time range" name="range" options={['7 days', '30 days']} value={range} onChange={setRange} />
      </div>

      <section className="card sales" aria-label="Sales and orders">
        <div className="totals">
          <Total label="Sales" value={money(totals.sales.value)} change={totals.sales.change} length={length} big />
          <Total label="Orders" value={totals.orders.value.toLocaleString('en-US')} change={totals.orders.change} length={length} />
          <Total label="Average order" value={money(totals.average.value, true)} change={totals.average.change} length={length} />
        </div>
        <Chart days={days.slice(-length)} />
      </section>

      <div className="two">
        <section className="card" aria-labelledby="help-title">
          <h2 id="help-title">Needs your help</h2>
          {stuck.length === 0 && <p className="quiet">Nothing is stuck right now.</p>}
          <ul className="stuck">
            {stuck.map((order) => (
              <li key={order.id}>
                <div>
                  <strong>{order.problem}</strong>
                  <span className="quiet">{order.patient}, order #{order.id}</span>
                </div>
                <StageCapsule stage={order.stage} problem />
              </li>
            ))}
          </ul>
          <a className="link" href="#orders">See all orders</a>
        </section>

        <section className="card" aria-labelledby="where-title">
          <h2 id="where-title">Where recent orders are</h2>
          <ol className="stages">
            {STAGES.map((stage) => {
              const count = orders.filter((order) => order.stage === stage).length
              return (
                <li key={stage}>
                  <span>{stage}</span>
                  <span className="pills" aria-hidden="true">
                    {Array.from({ length: count }, (_, i) => <i key={i} />)}
                  </span>
                  <strong>{count}</strong>
                </li>
              )
            })}
          </ol>
        </section>
      </div>
    </>
  )
}

function Total(props: { label: string; value: string; change: number | null; length: number; big?: boolean }) {
  const { change } = props
  return (
    <div className={props.big ? 'total total-big' : 'total'}>
      <span className="quiet">{props.label}</span>
      <strong>{props.value}</strong>
      {change !== null && (
        <span className={change < 0 ? 'down' : change > 0 ? 'up' : 'quiet'}>
          {change === 0 ? 'Same as' : `${change > 0 ? 'Up' : 'Down'} ${Math.abs(change)}% from`} the {props.length} days before
        </span>
      )}
    </div>
  )
}
