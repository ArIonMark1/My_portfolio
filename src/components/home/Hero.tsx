import { Link } from 'react-router'
import studioMobile from '../../assets/images/studio-mobile.webp'
import studio from '../../assets/images/studio.webp'
import { Arrow } from '../ui/Arrow'
import button from '../ui/button.module.css'
import styles from './hero.module.css'

export function Hero() {
  return (
    <section className={`shell ${styles.hero}`} aria-labelledby="hero-title">
      <div className={`inner ${styles.content}`}>
        <p className={styles.place}>Pordenone / Italia</p>
        <h1 id="hero-title">
          <span>Sviluppatore </span>
          <span>web <em>freelance.</em></span>
        </h1>
        <p className={styles.lead}>
          Sono Andrii Datsenko. Unisco marketing e sviluppo: creo siti, negozi online e web app pensati per portarti richieste, vendite e prenotazioni.
        </p>
        <div className={styles.actions}>
          <Link to={{ hash: '#contatti' }} className={`${button.button} ${button.accent} ${styles.quote}`}>
            <span><span className={styles.long}>Richiedi un </span><span className={styles.cap}>preventivo</span></span>
            <Arrow direction="down" />
          </Link>
          <Link to={{ hash: '#progetti' }} className={`${button.button} ${button.ghost} ${styles.works}`}>
            Vedi i progetti <Arrow direction="down" />
          </Link>
        </div>
      </div>
      <div className={styles.media}>
        <picture>
          <source media="(min-width: 1024px)" srcSet={studio} width={1254} height={644} />
          <img src={studioMobile} width={770} height={657} alt="" fetchPriority="high" />
        </picture>
        <p className={styles.badge}>Design + Sviluppo web</p>
      </div>
    </section>
  )
}
