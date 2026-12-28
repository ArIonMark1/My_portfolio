import { Link } from 'react-router'
import button from '../components/ui/button.module.css'
import styles from './text-page.module.css'

export function NotFoundPage() {
  return (
    <div className={`container ${styles.page}`}>
      <h1>Pagina non trovata</h1>
      <p>La pagina richiesta non esiste o è stata spostata.</p>
      <Link to="/" className={`${button.button} ${button.dark}`}>Torna alla home</Link>
    </div>
  )
}
