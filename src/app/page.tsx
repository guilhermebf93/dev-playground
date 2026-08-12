import styles from './styles.module.scss'

import { projects } from '@/data/projects'

import { ProjectCard } from './components/ProjectCard';

export default function Home() {
  return (
    <main>
      <section className={styles.container}>
        <h1>Dev Playground</h1>

        <p>Uma coleção de experimentos desenvolvidos com
        Next.js, React e TypeScript.</p>

        <h2>Labs:</h2>

        <ul className={styles.projectCards}>
          {projects.map(project => (
            <li key={project.title}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>     
      
    </main>
  );
}
