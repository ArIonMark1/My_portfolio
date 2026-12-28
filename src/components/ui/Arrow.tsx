const GLYPHS = { upRight: '↗', down: '↓', up: '↑', left: '←' }

export function Arrow({ direction = 'upRight' }: { direction?: keyof typeof GLYPHS }) {
  return <span aria-hidden="true">{GLYPHS[direction]}</span>
}
