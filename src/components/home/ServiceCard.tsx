import { Link } from 'react-router'
import { findPriceItem, formatPrice, type Offer } from '../../data/services'
import { Arrow } from '../ui/Arrow'
import { OfferIcon } from './OfferIcon'
import styles from './services.module.css'

export function ServiceCard({ offer }: { offer: Offer }) {
  const item = findPriceItem(offer.priceId)
  return (
    <article className={offer.featured ? `${styles.card} ${styles.featured}` : styles.card}>
      <p className={styles.kicker}>{offer.kicker}</p>
      <OfferIcon icon={offer.icon} className={styles.icon} />
      <h3>{offer.title}</h3>
      <p className={styles.price}>
        <small>da</small> <strong>{formatPrice(item.price)}</strong>
      </p>
      <p className={styles.summary}>{offer.summary}</p>
      <ul>
        {offer.features.map((feature) => <li key={feature}>{feature}</li>)}
      </ul>
      <Link to={{ hash: '#contatti' }} state={{ service: item.id }} className={styles.action} aria-label={`Chiedi un preventivo: ${offer.title}`}>
        Chiedi un preventivo <Arrow />
      </Link>
    </article>
  )
}
