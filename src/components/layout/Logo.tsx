import { Link } from 'react-router'
import { SITE } from '../../data/site'
import styles from './header.module.css'

export function Logo() {
  return (
    <Link to="/" className={styles.logo}>
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path d="M16 1v30M1 16h30M5.4 5.4l21.2 21.2M26.6 5.4 5.4 26.6" />
      </svg>
      {SITE.name}
    </Link>
  )
}
