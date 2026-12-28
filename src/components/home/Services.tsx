import { Link } from 'react-router'
import { AUTOMATION_PRICE_ID, findPriceItem, formatPrice, OFFERS } from '../../data/services'
import { Arrow } from '../ui/Arrow'
import button from '../ui/button.module.css'
import { SectionLabel } from '../ui/SectionLabel'
import { ServiceCard } from './ServiceCard'
import styles from './services.module.css'

export function Services() {
  const automation = findPriceItem(AUTOMATION_PRICE_ID)
  return (
    <section id="servizi" tabIndex={-1} className={styles.section} aria-labelledby="servizi-title">
      <div className="container">
        <SectionLabel>Servizi e prezzi</SectionLabel>
        <div className={styles.head}>
          <h2 id="servizi-title">Quale sito ti serve?</h2>
          <p>Ogni proposta include test, una revisione e la pubblicazione standard.</p>
        </div>
        <div className={styles.cards}>
          {OFFERS.map((offer) => <ServiceCard key={offer.priceId} offer={offer} />)}
        </div>
        <div className={styles.banner}>
          <div>
            <h3>App e automazioni da {formatPrice(automation.price)}</h3>
            <p>Collega il sito a Telegram, al calendario<span className={styles.wide}> o ai tuoi sistemi aziendali</span>.</p>
          </div>
          <Link to="/prezzi" className={`${button.button} ${button.dark} ${styles.all}`}>
            Tutti i prezzi <Arrow />
          </Link>
        </div>
      </div>
    </section>
  )
}
