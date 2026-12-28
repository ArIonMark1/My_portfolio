import { SITE } from '../data/site'
import styles from './text-page.module.css'

/** Чернетка: реквізити, строк зберігання й текст має підтвердити власник (ТЗ, розділ «Контакти»). */
export function PrivacyPage() {
  return (
    <article className={`container ${styles.page}`}>
      <h1>Informativa sulla privacy</h1>
      <p><strong>Bozza in attesa di approvazione.</strong></p>
      <h2>Quali dati raccoglie il modulo</h2>
      <p>Nome, indirizzo email, servizio scelto e descrizione del progetto.</p>
      <h2>Perché</h2>
      <p>Solo per rispondere alla tua richiesta e preparare un preventivo.</p>
      <h2>Contatto</h2>
      <p>Per domande o per chiedere la cancellazione dei dati scrivi a <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    </article>
  )
}
