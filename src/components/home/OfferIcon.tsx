import type { Offer } from '../../data/services'

const SHAPES: Record<Offer['icon'], string> = {
  columns: 'M3 3h16v16H3zM11 3v16',
  grid: 'M3 3h16v16H3zM11 3v16M3 11h16',
  rings: 'M11 1a10 10 0 1 0 0 20a10 10 0 0 0 0-20M11 5.5a5.500 5.500 0 1 0 0 11a5.500 5.500 0 0 0 0-11',
}

export function OfferIcon({ icon, className }: { icon: Offer['icon']; className: string }) {
  return (
    <svg viewBox="0 0 22 22" className={className} aria-hidden="true" focusable="false">
      <path d={SHAPES[icon]} fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}
