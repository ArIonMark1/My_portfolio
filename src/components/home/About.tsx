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
          <p>Ho studiato marketing e sviluppo siti web. Parto da quello che vuoi far fare ai clienti, dalla prima richiesta fino all’acquisto.</p>
          <p>Lavoro con React, TypeScript e Django. Seguo in prima persona lo sviluppo, i test e il lancio del sito.</p>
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
