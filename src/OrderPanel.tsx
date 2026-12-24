import { useEffect, useRef, type CSSProperties } from 'react'
import { Bottle } from './Bottle'
import { PLAN_COLORS, STAGES, type Order } from './data'
import { money, nextStage, shortDate } from './logic'
import { Button } from './ui'

type Props = {
  order: Order
  onChange: (before: Order, part: Partial<Order>, message: string) => void
  message: string
  onUndo: () => void
  onClose: () => void
}

/**
 * Slides in from the side. The browser's own <dialog> keeps focus inside, closes on Escape,
 * and puts focus back where it was. So we always close the dialog first, then tell the parent.
 */
export function OrderPanel({ order, onChange, message, onUndo, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const next = nextStage(order.stage)
  const reached = STAGES.indexOf(order.stage)

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal()
  }, [])

  return (
    <dialog
      ref={dialog}
      className="panel"
      aria-labelledby="panel-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === dialog.current) dialog.current.close() }}
    >
      <div className="panel-body">
        <div className="panel-art" style={{ '--plan': PLAN_COLORS[order.plan] } as CSSProperties}>
          <Button onClick={() => dialog.current?.close()}>Close</Button>
          <Bottle color={PLAN_COLORS[order.plan]} label={order.plan.replace(' plan', '')} />
        </div>
        <div>
          <h2 id="panel-title">{order.patient}</h2>
          <p className="quiet">Order #{order.id}, {order.city}</p>
        </div>

        {order.problem && <p className="alert"><strong>Needs your help</strong>{order.problem}</p>}

        <dl>
          <div><dt>Plan</dt><dd>{order.plan}</dd></div>
          <div><dt>Price</dt><dd>{money(order.price)}</dd></div>
          <div><dt>Placed</dt><dd>{shortDate(order.placed)}</dd></div>
        </dl>

        <h3>Progress</h3>
        <ol className="journey">
          {STAGES.map((stage, i) => (
            <li key={stage} className={i < reached ? 'done' : i === reached ? 'now' : ''} aria-current={i === reached ? 'step' : undefined}>
              {stage}
              <span className="quiet">{i < reached ? 'Done' : i === reached ? (next ? 'Happening now' : 'Finished') : 'Not yet'}</span>
            </li>
          ))}
        </ol>

        <div className="panel-foot">
          <p role="status">{message && <>{message}. <button type="button" className="link" onClick={onUndo}>Undo</button></>}</p>
          {order.problem ? (
            <Button kind="main" onClick={() => onChange(order, { problem: undefined }, 'Marked as fixed')}>Mark as fixed</Button>
          ) : (
            next && <Button kind="main" onClick={() => onChange(order, { stage: next }, `Moved to ${next}`)}>Move to {next}</Button>
          )}
        </div>
      </div>
    </dialog>
  )
}
