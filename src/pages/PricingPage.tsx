import { PriceList } from '../components/pricing/PriceList'
import { PricingHero } from '../components/pricing/PricingHero'
import styles from '../components/pricing/pricing.module.css'

export function PricingPage() {
  return (
    <>
      <PricingHero />
      <div className={`container ${styles.body}`}>
        <PriceList />
        <section className={styles.extras} aria-labelledby="extra-title">
          <h2 id="extra-title">Inclusi ed extra</h2>
          <p>
            Sono inclusi layout responsive, test, una revisione e pubblicazione standard. Dominio, hosting, licenze, abbonamenti e
            traduzioni sono esclusi. Concordiamo gli extra prima di iniziare.
          </p>
        </section>
      </div>
    </>
  )
}
