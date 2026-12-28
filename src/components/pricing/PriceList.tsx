import { Link } from 'react-router'
import { formatPrice, PRICE_LIST } from '../../data/services'
import { Arrow } from '../ui/Arrow'
import styles from './pricing.module.css'

export function PriceList() {
  return (
    <>
      <div className={styles.columns} aria-hidden="true">
        <span>Servizio</span>
        <span>A partire da</span>
      </div>
      <ul className={styles.list} aria-label="Servizi e prezzi di partenza">
        {PRICE_LIST.map((item) => (
          <li key={item.id}>
            <Link to={{ hash: '#contatti' }} state={{ service: item.id }} className={styles.row}>
              <h2>{item.name}</h2>
              <p>{item.description}</p>
              <strong>
                <span className="visually-hidden">A partire da </span>
                {formatPrice(item.price, item.monthly)}
              </strong>
              <span className={styles.arrow}><Arrow /></span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
