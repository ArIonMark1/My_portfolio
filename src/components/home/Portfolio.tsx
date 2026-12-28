import { useEffect, useRef, useState } from 'react'
import { PROJECTS, VISIBLE_PROJECTS } from '../../data/projects'
import { SITE } from '../../data/site'
import { Arrow } from '../ui/Arrow'
import button from '../ui/button.module.css'
import { SectionLabel } from '../ui/SectionLabel'
import { ProjectCard } from './ProjectCard'
import styles from './portfolio.module.css'

export function Portfolio() {
  const [showAll, setShowAll] = useState(false)
  const list = useRef<HTMLUListElement>(null)

  // Кнопка зникає після натискання, тому фокус переходить на першу нову картку.
  useEffect(() => {
    if (showAll) list.current?.children[VISIBLE_PROJECTS]?.querySelector('a')?.focus()
  }, [showAll])

  return (
    <section id="progetti" tabIndex={-1} className={styles.section} aria-labelledby="progetti-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.head}>
          <SectionLabel>Portfolio</SectionLabel>
          <h2 id="progetti-title">Progetti scelti</h2>
        </div>
        <ul ref={list} className={styles.list}>
          {PROJECTS.map((project, index) => (
            <li key={project.slug} hidden={!showAll && index >= VISIBLE_PROJECTS}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
        {!showAll && PROJECTS.length > VISIBLE_PROJECTS && (
          <div className={styles.more}>
            <button type="button" className={`${button.button} ${button.dark}`} onClick={() => setShowAll(true)}>
              Mostra altri progetti <Arrow direction="down" />
            </button>
          </div>
        )}
        <a href={SITE.github} target="_blank" rel="noreferrer" className={styles.github}>
          Profilo GitHub <Arrow />
        </a>
      </div>
    </section>
  )
}
