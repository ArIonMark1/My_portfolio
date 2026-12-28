import { SITE } from '../../data/site'
import { Arrow } from '../ui/Arrow'
import styles from './footer.module.css'

export function Footer() {
  return (
    <footer className={`container ${styles.footer}`}>
      <p>© {SITE.name}</p>
      <a href={SITE.github} target="_blank" rel="noreferrer" className={styles.github}>
        GitHub <Arrow />
      </a>
      <button type="button" className={styles.top} onClick={() => window.scrollTo({ top: 0 })}>
        Torna su <Arrow direction="up" />
      </button>
    </footer>
  )
}
