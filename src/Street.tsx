// The street on the Overview page. Each stop is one stage of an order.
// Colors come from styles.css, so the same drawing works by day and at dusk.
import type { ReactNode } from 'react'
import { STAGES, type Order, type Stage } from './data'

export function Street({ orders, onPick }: { orders: Order[]; onPick: (stage: Stage) => void }) {
  return (
    <ol className="street">
      {STAGES.map((stage) => {
        const here = orders.filter((order) => order.stage === stage)
        const stuck = here.filter((order) => order.problem).length
        return (
          <li key={stage}>
            <a href="#orders" onClick={() => onPick(stage)}>
              <svg viewBox="0 0 240 210" aria-hidden="true">{drawings[stage]}</svg>
              <span className="parcels" aria-hidden="true">
                {here.slice(0, 5).map((order) => (
                  <Parcel key={order.id} stuck={!!order.problem} />
                ))}
              </span>
              <span className="stop">
                <strong>{here.length}</strong>
                <span>
                  {stage}
                  <small>{stuck ? `${stuck} needs help` : 'On track'}</small>
                </span>
              </span>
            </a>
          </li>
        )
      })}
    </ol>
  )
}

function Parcel({ stuck }: { stuck: boolean }) {
  return (
    <svg viewBox="0 0 30 26" className={stuck ? 'parcel parcel-stuck' : 'parcel'}>
      <rect y="2" width="30" height="24" rx="3" className="box" />
      <path d="M12 2h6v24h-6z" className="tape" />
      {stuck && <path d="M15 7v8M15 20v.01" className="mark" />}
    </svg>
  )
}

/** A window with a cross bar. Lit at dusk, pale blue by day. */
function Pane({ x, y, w = 26, h = 34 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx="3" className="glass" />
      <path d={`M${x + w / 2} ${y}v${h}M${x} ${y + h * 0.45}h${w}`} className="bar" />
    </>
  )
}

function Tree({ x, size = 1 }: { x: number; size?: number }) {
  return (
    <g transform={`translate(${x} 210) scale(${size})`}>
      <path d="M-3 0v-44h6V0z" className="trunk" />
      <ellipse cy="-62" rx="25" ry="33" className="leaf" />
      <path d="M0-95a25 33 0 0 1 0 66z" className="leaf-dark" />
    </g>
  )
}

const drawings: Record<Stage, ReactNode> = {
  // A townhouse. Someone upstairs is ordering on their phone.
  Ordered: (
    <>
      <Tree x={30} size={0.9} />
      <path d="M64 210V44l54-30 54 30v166z" className="coral" />
      <path d="M118 14l54 30v166h-54z" className="shade" />
      <path d="M56 50l62-35 62 35-4-13-58-33-58 33z" className="roof" />
      <rect x="144" y="8" width="16" height="30" className="roof" />
      <Pane x={76} y={118} /><Pane x={134} y={118} /><Pane x={134} y={64} />
      <rect x="76" y="64" width="26" height="34" rx="3" className="glass" />
      <path d="M80 98c0-14 18-14 18 0z" className="ink" /><circle cx="89" cy="80" r="6" className="ink" />
      <path d="M104 160h28v50h-28z" className="door" /><circle cx="126" cy="187" r="2" className="glass" />
      <path d="M96 210v-6h44v6z" className="step" />
      <g className="float">
        <path d="M22 30a9 9 0 0 1 9-9h32a9 9 0 0 1 9 9v20a9 9 0 0 1-9 9h-1l6 11-17-11H31a9 9 0 0 1-9-9z" className="paper" />
        <rect x="33" y="33" width="28" height="14" rx="7" className="pill" /><path d="M47 33h7a7 7 0 0 1 0 14h-7z" className="pill-end" />
      </g>
    </>
  ),
  // The clinic, with a clinician at the window.
  'Clinician review': (
    <>
      <path d="M22 210V84h196v126z" className="mint" />
      <path d="M120 84h98v126h-98z" className="shade" />
      <path d="M14 72h212v14H14z" className="trim" />
      <path d="M88 72V34h64v38z" className="trim" />
      <path d="M113 40h14v9h9v12h-9v9h-14v-9h-9V49h9z" className="cross" />
      <rect x="36" y="104" width="58" height="54" rx="3" className="glass" />
      <path d="M46 158c0-28 38-28 38 0z" className="coat" /><circle cx="65" cy="126" r="10" className="ink" />
      <path d="M58 142v7a7 7 0 0 0 14 0v-7" className="scope" />
      <path d="M104 118h36v92h-36z" className="door" /><path d="M110 125h24v46h-24z" className="glass" /><path d="M122 125v46" className="bar" />
      <rect x="152" y="104" width="54" height="54" rx="3" className="glass" /><path d="M160 116h30M160 126h38M160 136h22" className="chart-line" />
      <path d="M30 210v-20h64v20zM150 210v-20h60v20z" className="planter" />
      <path d="M34 190q8-16 16 0 8-18 16 0 8-16 16 0zM154 190q8-16 16 0 8-18 16 0 8-16 16 0z" className="leaf" />
    </>
  ),
  // The pharmacy, with bottles in the window.
  Pharmacy: (
    <>
      <path d="M26 210V34h188v176z" className="plum" />
      <path d="M120 34h94v176h-94z" className="shade" />
      <path d="M18 26h204v14H18z" className="roof" />
      <Pane x={42} y={52} h={28} /><Pane x={107} y={52} h={28} /><Pane x={172} y={52} h={28} />
      <rect x="38" y="112" width="100" height="78" rx="3" className="glass" />
      <path d="M38 150h100" className="shelf" />
      {[48, 71, 94, 117].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 131q0-5 4-5h6q4 0 4 5v18h-14z`} className={i % 2 ? 'pill' : 'jar'} /><path d={`M${x + 2} 120h10v6H${x + 2}z`} className="paper" />
          <path d={`M${x} 171q0-5 4-5h6q4 0 4 5v19h-14z`} className={i % 2 ? 'jar' : 'pill'} /><path d={`M${x + 2} 160h10v6H${x + 2}z`} className="paper" />
        </g>
      ))}
      <path d="M156 122h42v88h-42z" className="door" /><path d="M163 130h28v44h-28z" className="glass" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <path key={i} d={`M${28 + i * 23} 90h23v20a11.5 11.5 0 0 1-23 0z`} className={i % 2 ? 'paper' : 'pill'} />
      ))}
    </>
  ),
  // The delivery van, on its way.
  Shipped: (
    <>
      <Tree x={216} size={1.1} />
      <path d="M14 210V84q0-14 16-14" className="lamp" /><circle cx="34" cy="75" r="7" className="glow" />
      <g className="van">
        <path d="M34 194V122a8 8 0 0 1 8-8h96v80z" className="paper" />
        <path d="M138 132h34q8 0 12 7l16 26q4 5 4 11v18h-66z" className="pill" />
        <path d="M148 142h21q5 0 8 5l11 19h-40z" className="glass" />
        <rect x="62" y="140" width="50" height="24" rx="12" className="pill" /><path d="M87 140h13a12 12 0 0 1 0 24H87z" className="jar" />
        <path d="M30 186h178v9H30z" className="ink" />
        <rect x="198" y="172" width="8" height="8" rx="2" className="glow" />
        {[68, 168].map((x) => (
          <g key={x}><circle cx={x} cy="194" r="16" className="ink" /><circle cx={x} cy="194" r="7" className="paper" /></g>
        ))}
      </g>
    </>
  ),
  // Home again. The parcel has reached the front step.
  Delivered: (
    <>
      <Tree x={214} size={0.95} />
      <path d="M40 210v-98l70-54 70 54v98z" className="butter" />
      <path d="M110 58l70 54v98h-70z" className="shade" />
      <path d="M26 122l84-66 84 66 8-11-92-73-92 73z" className="roof" />
      <circle cx="110" cy="98" r="12" className="glass" /><path d="M110 86v24M98 98h24" className="bar" />
      <Pane x={54} y={134} w={34} h={36} />
      <path d="M52 172h38v8H52z" className="planter" />
      <path d="M118 146a18 18 0 0 1 36 0v64h-36z" className="door" /><path d="M126 148a10 10 0 0 1 20 0v14h-20z" className="glass" />
      <path d="M108 210v-7h56v7z" className="step" />
      <path d="M22 210v-34" className="lamp" /><path d="M10 176v-12a8 8 0 0 1 8-8h12a8 8 0 0 1 8 8v12z" className="pill" />
    </>
  ),
}
