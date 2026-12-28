import type { Project } from '../../data/projects'
import styles from './cover.module.css'

/** Обкладинка-концепт: одна композиція, що масштабується разом із контейнером. */
export function ProjectCover({ cover, variant = 'card' }: { cover: Project['cover']; variant?: 'card' | 'hero' }) {
  return (
    <div className={`${styles.cover} ${styles[cover.theme]} ${styles[variant]}`} aria-hidden="true" data-cover>
      <div className={styles.screen}>
        <div className={styles.canvas}>
          <span className={styles.brand}>{cover.brand}</span>
          <span className={styles.headline}>
            {cover.headline[0]}
            <br />
            {cover.headline[1]}
          </span>
          <span className={styles.note}>{cover.note}</span>
          <span className={styles.cta}>
            {cover.action} <span>↗</span>
          </span>
          <img src={cover.image} width={310} height={518} alt="" loading="lazy" />
        </div>
      </div>
    </div>
  )
}
