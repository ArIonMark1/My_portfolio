import { Link } from 'react-router'
import { NAV_ITEMS } from '../../data/site'
import { Arrow } from '../ui/Arrow'
import button from '../ui/button.module.css'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'
import styles from './header.module.css'

export function Header() {
  return (
    <header className={`container ${styles.header}`}>
      <Logo />
      <nav className={styles.nav} aria-label="Principale">
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <Link to={item.to}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <Link to={{ hash: '#contatti' }} className={`${button.button} ${button.dark} ${styles.cta}`}>
        Parliamone <Arrow direction="down" />
      </Link>
      <MobileMenu />
    </header>
  )
}
