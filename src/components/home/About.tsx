import { PROCESS_STEPS } from '../../data/content'
import { SectionLabel } from '../ui/SectionLabel'
import styles from './about.module.css'

export function About() {
  return (
    <section id="profilo" tabIndex={-1} className={styles.section} aria-labelledby="profilo-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.bio}>
          <SectionLabel onDark>Chi sono</SectionLabel>
          <h2 id="profilo-title">Andrii Datsenko</h2>
          <p>Prima del codice ho studiato marketing. Per questo parto dai tuoi clienti: cosa cercano, cosa li convince e cosa devono fare sul sito.</p>
          <p>Sviluppo con React, TypeScript, Node.js e Django: interfacce veloci, moduli che controllano i dati, integrazioni via API e database.</p>
          <p>Ti seguo in prima persona, dalla prima idea ai test e al lancio. Possiamo parlare in italiano, ucraino o inglese.</p>
        </div>
        <ol className={styles.steps}>
          {PROCESS_STEPS.map((step, index) => (
            <li key={step.title}>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
