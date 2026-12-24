// Small building blocks shared by every screen.
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { STAGES, type Stage } from './data'

export function Button({ kind = 'plain', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { kind?: 'plain' | 'main' }) {
  return <button type="button" {...rest} className={`button button-${kind}`} />
}

/** A row of choices where exactly one is picked. Built on radio buttons, so arrow keys work. */
export function Choice<T extends string>(props: {
  label: string
  name: string
  options: readonly T[]
  value: T
  onChange: (value: T) => void
}) {
  return (
    <fieldset className="choice">
      <legend className="hidden">{props.label}</legend>
      {props.options.map((option) => (
        <label key={option}>
          <input type="radio" name={props.name} checked={option === props.value} onChange={() => props.onChange(option)} />
          <span>{option}</span>
        </label>
      ))}
    </fieldset>
  )
}

/** The capsule that fills up as an order moves from Ordered to Delivered. */
export function StageCapsule({ stage, problem }: { stage: Stage; problem?: boolean }) {
  const done = STAGES.indexOf(stage) + 1
  return (
    <span className={problem ? 'capsule capsule-problem' : 'capsule'}>
      <span className="capsule-bar" aria-hidden="true">
        {STAGES.map((name, i) => (
          <i key={name} className={i < done ? 'on' : ''} />
        ))}
      </span>
      <span>{stage}</span>
    </span>
  )
}

export function Field({ label, note, children }: { label: string; note?: string; children: ReactNode }) {
  return (
    <label className="field">
      <span className="field-label">
        {label}
        {note && <small>{note}</small>}
      </span>
      {children}
    </label>
  )
}
