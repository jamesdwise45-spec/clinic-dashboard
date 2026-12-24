import { useEffect, useState, type CSSProperties } from 'react'
import { readableText } from './logic'
import { Button, Choice, Field } from './ui'

const COLORS = { Clay: '#c2543a', Pine: '#1f6b57', Marigold: '#f0b13c', Harbor: '#2b5f9e', Plum: '#7a3f68' }
const CORNERS = { Square: '3px', Soft: '14px', Round: '28px' }
const PLANS = [
  { name: 'Skin plan', price: 48 },
  { name: 'Sleep plan', price: 39 },
  { name: 'Hair plan', price: 54 },
]

const START = {
  name: 'Maplewick',
  headline: 'Care that comes to your door',
  button: 'Start your visit',
  color: COLORS.Pine,
  corners: 'Soft' as keyof typeof CORNERS,
  prices: true,
}
type Settings = typeof START

function savedSettings(): Settings {
  try {
    return { ...START, ...JSON.parse(localStorage.getItem('storefront') ?? '{}') }
  } catch {
    return START
  }
}

export function Storefront() {
  const [shop, setShop] = useState(savedSettings)
  const [size, setSize] = useState<'Computer' | 'Phone'>('Computer')
  const change = (part: Partial<Settings>) => setShop((old) => ({ ...old, ...part }))

  useEffect(() => {
    try {
      localStorage.setItem('storefront', JSON.stringify(shop))
    } catch {
      // Saving is a bonus. The editor works without it.
    }
  }, [shop])

  // The preview reads these three values in CSS, so one change restyles everything.
  const look = {
    '--shop': shop.color,
    '--shop-text': readableText(shop.color),
    '--shop-corner': CORNERS[shop.corners],
  } as CSSProperties

  return (
    <>
      <div className="page-head">
        <h1>Storefront</h1>
        <div className="wide">
          <Choice label="Preview size" name="size" options={['Computer', 'Phone']} value={size} onChange={setSize} />
        </div>
      </div>
      <div className="editor">
        <form className="card controls" onSubmit={(e) => e.preventDefault()}>
          <Field label="Clinic name">
            <input value={shop.name} maxLength={24} onChange={(e) => change({ name: e.target.value })} />
          </Field>
          <Field label="Headline" note={`${shop.headline.length} of 48`}>
            <textarea rows={2} value={shop.headline} maxLength={48} onChange={(e) => change({ headline: e.target.value })} />
          </Field>
          <Field label="Button text">
            <input value={shop.button} maxLength={24} onChange={(e) => change({ button: e.target.value })} />
          </Field>

          <fieldset className="colors">
            <legend className="field-label">Brand color</legend>
            {Object.entries(COLORS).map(([name, hex]) => (
              <label key={name} style={{ background: hex, color: readableText(hex) }}>
                <input type="radio" name="color" checked={shop.color === hex} onChange={() => change({ color: hex })} aria-label={name} />
              </label>
            ))}
            <label className="any-color">
              Your own
              <input type="color" value={shop.color} onChange={(e) => change({ color: e.target.value })} />
            </label>
          </fieldset>

          <div>
            <p className="field-label">Corners</p>
            <Choice label="Corners" name="corners" options={['Square', 'Soft', 'Round']} value={shop.corners} onChange={(corners) => change({ corners })} />
          </div>
          <label className="switch">
            <input type="checkbox" role="switch" checked={shop.prices} onChange={(e) => change({ prices: e.target.checked })} />
            Show prices
          </label>
          <Button onClick={() => setShop(START)}>Start over</Button>
        </form>

        <section className={size === 'Phone' ? 'stage stage-phone' : 'stage'} aria-label="Storefront preview">
          <div className="shop" style={look}>
            <p className="shop-name">{shop.name || 'Your clinic'}</p>
            <div className="shop-hero">
              <div>
                <h2>{shop.headline || 'Your headline'}</h2>
                <p>Answer a few questions, hear back from a clinician, and get your plan by mail.</p>
                <span className="shop-button">{shop.button || 'Button text'}</span>
              </div>
              <Bottle label={shop.name} />
            </div>
            <ul className="shop-plans">
              {PLANS.map((plan) => (
                <li key={plan.name}>
                  <strong>{plan.name}</strong>
                  {shop.prices && <span>${plan.price} a month</span>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </>
  )
}

/** A drawing, not a photo, so it can take the clinic's own color. Long names become an initial. */
function Bottle({ label }: { label: string }) {
  return (
    <svg className="bottle" viewBox="0 0 200 240" aria-hidden="true">
      <ellipse cx="100" cy="222" rx="82" ry="10" className="b-shadow" />
      <rect x="56" y="18" width="88" height="38" rx="7" className="b-cap" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${64 + i * 9} 24v26`} className="b-ridge" />)}
      <path d="M50 74q0-14 14-14h72q14 0 14 14v132q0 16-16 16H66q-16 0-16-16z" className="b-body" />
      <rect x="50" y="98" width="100" height="84" className="b-label" />
      <text x="100" y="128" textAnchor="middle">{label.length > 11 ? label[0] : label}</text>
      <path d="M66 146h68M66 158h46" className="b-line" />
      <path d="M62 70v144" className="b-shine" />
      <g transform="rotate(-24 164 210)"><rect x="142" y="201" width="46" height="19" rx="9.5" className="b-cap" /><path d="M165 201h13.5a9.5 9.5 0 0 1 0 19H165z" className="b-body" /></g>
    </svg>
  )
}
