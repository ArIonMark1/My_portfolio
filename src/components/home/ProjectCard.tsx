import { Link } from 'react-router'
import type { Project } from '../../data/projects'
import { Arrow } from '../ui/Arrow'
import { ProjectCover } from '../projects/ProjectCover'
import styles from './portfolio.module.css'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link to={`/progetti/${project.slug}`} className={styles.card}>
      <ProjectCover cover={project.cover} />
      <div className={styles.caption}>
        <h3>{project.name}</h3>
        <span className={styles.tag}>{project.tag}</span>
        <span className={styles.arrow}><Arrow /></span>
        <p>{project.summary}</p>
      </div>
    </Link>
  )
}
