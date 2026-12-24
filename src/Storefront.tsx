import { useEffect, useState, type CSSProperties } from 'react'
import { Bottle } from './Bottle'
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
  hero: 'Bold' as 'Soft' | 'Bold',
  prices: true,
}
type Settings = typeof START

/** A pretend web address. ".example" is reserved, so it can never be a real site. */
const address = (name: string) => `${name.toLowerCase().replace(/[^a-z0-9]/g, '') || 'yourclinic'}.example`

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
            <p className="field-label">Top section</p>
            <Choice label="Top section" name="hero" options={['Soft', 'Bold']} value={shop.hero} onChange={(hero) => change({ hero })} />
          </div>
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
          <div className="frame">
            <p className="address" aria-hidden="true"><i /><i /><i /><span>{address(shop.name)}</span></p>
            <div className={shop.hero === 'Bold' ? 'shop shop-bold' : 'shop'} style={look}>
              <div className="shop-hero">
                <p className="shop-name">{shop.name || 'Your clinic'}</p>
                <div className="shop-words">
                  <h2>{shop.headline || 'Your headline'}</h2>
                  <p>Answer a few questions, hear back from a clinician, and get your plan by mail.</p>
                  <span className="shop-button">{shop.button || 'Button text'}</span>
                </div>
                <div className="shop-art"><Bottle color="var(--shop-bottle)" label={shop.name} /></div>
              </div>
              <ul className="shop-plans">
                {PLANS.map((plan) => (
                  <li key={plan.name}>
                    <span className="shop-pack"><Bottle color="var(--shop)" /></span>
                    <strong>{plan.name}</strong>
                    {shop.prices && <span>${plan.price} a month</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
