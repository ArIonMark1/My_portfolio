import { TECH_STACK, TECH_STACK_MOBILE } from '../../data/site'
import styles from './tech-strip.module.css'

export function TechStrip() {
  return (
    <ul className={`container ${styles.strip}`} aria-label="Tecnologie">
      {TECH_STACK.map((tech) => (
        <li key={tech} className={TECH_STACK_MOBILE.includes(tech) || tech === 'REST API' ? undefined : styles.wide}>
          {tech === 'REST API' ? <><span className={styles.wideInline}>REST </span>API</> : tech}
        </li>
      ))}
    </ul>
  )
}
