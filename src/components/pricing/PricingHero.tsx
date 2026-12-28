import { Link } from 'react-router'
import { Arrow } from '../ui/Arrow'
import button from '../ui/button.module.css'
import { SectionLabel } from '../ui/SectionLabel'
import styles from './pricing.module.css'

export function PricingHero() {
  return (
    <section className={`shell ${styles.hero}`} aria-labelledby="prezzi-title">
      <div className={`inner ${styles.heroInner}`}>
        <div>
          <SectionLabel onDark>Prezzi di partenza</SectionLabel>
          <h1 id="prezzi-title">
            Quanto costa <em>il tuo sito?</em>
          </h1>
          <p className={styles.lead}>Scegli una soluzione. Ti preparo un preventivo in base alle funzioni che ti servono.</p>
        </div>
        <Link to={{ hash: '#contatti' }} className={`${button.button} ${button.accent} ${styles.quote}`}>
          Richiedi un preventivo <Arrow direction="down" />
        </Link>
      </div>
    </section>
  )
}
