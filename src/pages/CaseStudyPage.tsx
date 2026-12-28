import { Link, useParams } from 'react-router'
import { ProjectCover } from '../components/projects/ProjectCover'
import { Arrow } from '../components/ui/Arrow'
import button from '../components/ui/button.module.css'
import { SectionLabel } from '../components/ui/SectionLabel'
import { CASE_STUDIES } from '../data/case-studies'
import { PROJECTS } from '../data/projects'
import { NotFoundPage } from './NotFoundPage'
import styles from './case-study.module.css'

export function CaseStudyPage() {
  const { slug } = useParams()
  const study = CASE_STUDIES.find((entry) => entry.slug === slug)
  const project = PROJECTS.find((entry) => entry.slug === slug)
  if (!study || !project) return <NotFoundPage />

  return (
    <article className={`container ${styles.case}`}>
      <Link to="/#progetti" className={styles.back}>
        <Arrow direction="left" /> Tutti i progetti
      </Link>
      <header className={styles.intro}>
        <SectionLabel>{study.kicker}</SectionLabel>
        <h1>{study.title}</h1>
        <p>{study.lead}</p>
      </header>
      <div className={styles.cover}>
        <ProjectCover cover={project.cover} variant="hero" />
      </div>
      <ol className={styles.steps}>
        {study.steps.map((step, index) => (
          <li key={step.title}>
            <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <h2>{step.title}</h2>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
      <ul className={styles.stack} aria-label="Tecnologie usate">
        {study.stack.map((tech) => <li key={tech}>{tech}</li>)}
      </ul>
      <a href={study.siteUrl} target="_blank" rel="noreferrer" className={`${button.button} ${button.dark} ${styles.visit}`}>
        Visita il sito <Arrow />
      </a>
    </article>
  )
}
