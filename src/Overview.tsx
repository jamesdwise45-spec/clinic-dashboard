import { useState } from 'react'
import { Bottle } from './Bottle'
import { Chart } from './Chart'
import { PLAN_COLORS, type Day, type Order } from './data'
import { money, summarize, type Filter } from './logic'
import { Street } from './Street'
import { Choice, StageCapsule } from './ui'

type Props = { orders: Order[]; days: Day[]; onPick: (filter: Filter) => void }

export function Overview({ orders, days, onPick }: Props) {
  const [range, setRange] = useState<'7 days' | '30 days'>('30 days')
  const length = range === '7 days' ? 7 : 30
  const totals = summarize(days, length)
  const stuck = orders.filter((order) => order.problem)

  return (
    <>
      <section className="scene" aria-labelledby="scene-title">
        <div className="sky" aria-hidden="true"><i /><i /><i /></div>
        <h1 id="scene-title">{stuck.length ? `${stuck.length} ${stuck.length === 1 ? 'order needs' : 'orders need'} your help` : 'Every order is on track'}</h1>
        <p>{orders.length} recent orders, from checkout to front door.</p>
        <Street orders={orders} onPick={onPick} />
      </section>

      <div className="two">
        <section className="card" aria-labelledby="sales-title">
          <div className="card-head">
            <h2 id="sales-title">Sales</h2>
            <Choice label="Time range" name="range" options={['7 days', '30 days']} value={range} onChange={setRange} />
          </div>
          <div className="totals">
            <Total label="Total sales" value={money(totals.sales.value)} change={totals.sales.change} length={length} big />
            <Total label="Orders" value={totals.orders.value.toLocaleString('en-US')} change={totals.orders.change} length={length} />
            <Total label="Average order" value={money(totals.average.value, true)} change={totals.average.change} length={length} />
          </div>
          <Chart days={days.slice(-length)} />
        </section>

        <section className="card" aria-labelledby="help-title">
          <h2 id="help-title">Needs your help</h2>
          {stuck.length === 0 && <p className="quiet">Nothing is stuck right now.</p>}
          <ul className="stuck">
            {stuck.map((order) => (
              <li key={order.id}>
                <Bottle color={PLAN_COLORS[order.plan]} />
                <div>
                  <strong>{order.problem}</strong>
                  <span className="quiet">{order.patient}, #{order.id}</span>
                  <StageCapsule stage={order.stage} problem />
                </div>
              </li>
            ))}
          </ul>
          <a className="link" href="#orders" onClick={() => onPick(stuck.length ? 'Needs help' : 'All')}>
            {stuck.length ? 'Fix these orders' : 'See all orders'}
          </a>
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
          {change === 0 ? 'Same as' : `${change > 0 ? 'Up' : 'Down'} ${Math.abs(change)}% on`} prior {props.length} days
        </span>
      )}
    </div>
  )
}
