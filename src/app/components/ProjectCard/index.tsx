import styles from './styles.module.scss'

import Link from 'next/link'

import { ArrowRight } from 'lucide-react'
import { PROJECT_STATUS } from '@/constants/project-status'

import type { Project } from '@/types/project'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard ({ project }: ProjectCardProps) {
  const status = PROJECT_STATUS[project.status]
  const Icon = status.icon

  return(
    <div className={styles.card}>
      <h4>{project.title}</h4>

      <p>{project.description}</p>

      <div className={styles.tags}>
        {project.tags.map(tag => (
          <span key={tag} className={styles.tag}>{tag}</span>
        ))}
      </div>      

      <div className={styles.bottomRow}>
        <p>{project.complexity.charAt(0).toUpperCase() + project.complexity.slice(1)}</p>

        <div>
          <Icon className={styles.icon} /> 
          <p>{project.status.charAt(0).toUpperCase() + project.status.slice(1).replace('-', ' ')}</p>
        </div>
        
        <Link href={project.slug} className={styles.iconContainer}>
          <ArrowRight className={styles.icon} />
        </Link>
      </div>
    </div>
  )
}