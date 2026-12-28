import { SITE } from '../../data/site'
import { Arrow } from '../ui/Arrow'
import { SectionLabel } from '../ui/SectionLabel'
import { ContactForm } from './ContactForm'
import styles from './contact.module.css'

export function ContactSection() {
  return (
    <section id="contatti" tabIndex={-1} className={styles.section} aria-labelledby="contatti-title">
      <div className={`shell ${styles.box}`}>
        <div className={`inner ${styles.grid}`}>
          <div className={styles.intro}>
            <SectionLabel onDark>Contatti</SectionLabel>
            <h2 id="contatti-title">
              Parliamo del <em>tuo progetto.</em>
            </h2>
            <a className={styles.email} href={`mailto:${SITE.email}`}>
              {SITE.email} <Arrow />
            </a>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
