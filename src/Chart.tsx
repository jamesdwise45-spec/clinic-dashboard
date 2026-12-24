import { useState, type CSSProperties, type KeyboardEvent } from 'react'
import type { Day } from './data'
import { money, shortDate } from './logic'
import { Button } from './ui'

/** One bar per day. Point at a bar, or focus the chart and use the arrow keys, to read a day. */
export function Chart({ days }: { days: Day[] }) {
  const [picked, setPicked] = useState<number | null>(null)
  const [asTable, setAsTable] = useState(false)
  // Round the top of the chart up to the next thousand dollars.
  const top = Math.ceil(Math.max(...days.map((day) => day.sales)) / 1000) * 1000
  const best = days.reduce((high, row, i) => (row.sales > days[high].sales ? i : high), 0)
  const day = picked === null ? null : days[picked]

  function onKeyDown(event: KeyboardEvent) {
    const last = days.length - 1
    const at = picked ?? last + 1
    const move: Record<string, number> = { ArrowLeft: Math.max(0, at - 1), ArrowRight: Math.min(last, at + 1), Home: 0, End: last }
    if (!(event.key in move)) return
    event.preventDefault()
    setPicked(move[event.key])
  }

  return (
    <div className="chart">
      <div className="chart-head">
        <h3>Sales by day</h3>
        <Button aria-pressed={asTable} onClick={() => setAsTable(!asTable)}>Show as table</Button>
      </div>

      {asTable ? (
        <div className="scroll" tabIndex={0} role="region" aria-label="Sales by day, table">
          <table>
            <thead><tr><th scope="col">Day</th><th scope="col">Orders</th><th scope="col">Sales</th></tr></thead>
            <tbody>
              {days.map((row) => (
                <tr key={row.date}><td>{shortDate(row.date)}</td><td>{row.orders}</td><td>{money(row.sales)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div
          className="plot"
          role="group"
          tabIndex={0}
          aria-label="Sales by day, bar chart. Use the left and right arrow keys to read each day."
          onKeyDown={onKeyDown}
          onBlur={() => setPicked(null)}
          onPointerLeave={() => setPicked(null)}
        >
          <span className="tick" style={{ bottom: '100%' }}>{money(top)}</span>
          <span className="tick" style={{ bottom: '50%' }}>{money(top / 2)}</span>
          <div className="bars" aria-hidden="true">
            {days.map((row, i) => (
              <div key={row.date} className={i === picked ? 'slot picked' : 'slot'} onPointerEnter={() => setPicked(i)} onPointerDown={() => setPicked(i)}>
                <i style={{ height: `${(row.sales / top) * 100}%` }}>{i === best && picked === null && <b>Best day</b>}</i>
              </div>
            ))}
          </div>
          {day && picked !== null && (
            <div className="tip" style={{ '--at': (picked + 0.5) / days.length } as CSSProperties}>
              <strong>{money(day.sales)}</strong>
              <span>{shortDate(day.date)}, {day.orders} orders</span>
            </div>
          )}
          <p className="hidden" aria-live="polite">{day && `${shortDate(day.date)}: ${money(day.sales)} from ${day.orders} orders`}</p>
          <div className="ends" aria-hidden="true"><span>{shortDate(days[0].date)}</span><span>{shortDate(days[days.length - 1].date)}</span></div>
        </div>
      )}
    </div>
  )
}
