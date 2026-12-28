import { useState } from 'react'
import { TECH_STACK } from '../../data/site'
import styles from './tech-strip.module.css'

export function TechStrip() {
  const [paused, setPaused] = useState(false)
  const items = TECH_STACK.map((tech) => <li key={tech}>{tech}</li>)

  return (
    <div className={`container ${styles.strip}`}>
      <div className={styles.viewport}>
        <div className={paused ? `${styles.track} ${styles.paused}` : styles.track}>
          <ul className={styles.list} aria-label="Tecnologie">{items}</ul>
          {/* Друга копія лише замикає цикл прокрутки. */}
          <ul className={`${styles.list} ${styles.copy}`} aria-hidden="true">{items}</ul>
        </div>
      </div>
      <button type="button" className={styles.toggle} aria-pressed={paused} aria-label="Ferma lo scorrimento" onClick={() => setPaused(!paused)}>
        <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
      </button>
    </div>
  )
}
