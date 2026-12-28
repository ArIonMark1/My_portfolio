import styles from './section-label.module.css'

export function SectionLabel({ children, onDark = false }: { children: string; onDark?: boolean }) {
  return <p className={onDark ? `${styles.label} ${styles.onDark}` : styles.label}>{children}</p>
}
