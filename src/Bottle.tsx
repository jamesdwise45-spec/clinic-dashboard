import type { CSSProperties } from 'react'

/** A drawing, not a photo, so it can be any color. Leave out the label for the small version. */
export function Bottle({ color, label }: { color: string; label?: string }) {
  return (
    <svg className="bottle" viewBox="0 0 200 240" aria-hidden="true" style={{ '--bottle': color } as CSSProperties}>
      <ellipse cx="100" cy="224" rx="80" ry="9" className="b-shadow" />
      <rect x="56" y="16" width="88" height="40" rx="8" className="b-cap" />
      <path d="M100 16h36a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8h-36z" className="b-dim" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${64 + i * 9} 23v26`} className="b-ridge" />
      ))}
      <path d="M46 78q0-18 18-18h72q18 0 18 18v126q0 18-18 18H64q-18 0-18-18z" className="b-body" />
      <path d="M100 60h36q18 0 18 18v126q0 18-18 18h-36z" className="b-dim" />
      <rect x="46" y="98" width="108" height="86" className="b-label" />
      <path d="M100 98h54v86h-54z" className="b-dim" />
      {label && (
        <text x="100" y="130" textAnchor="middle">
          {label.length > 11 ? label[0] : label}
        </text>
      )}
      <path d="M66 148h68M66 162h44" className="b-line" />
      <path d="M59 76v130" className="b-shine" />
      <g transform="rotate(-24 166 212)">
        <rect x="142" y="202" width="48" height="20" rx="10" className="b-cap" />
        <path d="M166 202h14a10 10 0 0 1 0 20h-14z" className="b-body" />
      </g>
    </svg>
  )
}
