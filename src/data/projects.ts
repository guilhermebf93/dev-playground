import type { Project } from '@/types/project'

export const projects: Project[] = [
  {
    slug: 'password-generator',
    title: '🔑 Password Generator',
    description: 'Random password generator',
    tags: ['String', 'Shuffle', 'Test', 'Validation'],
    status: 'completed',
    complexity: 'simple'
  },
  {
    slug: 'stopwatch',
    title: '⏱️ Stopwatch',
    description: 'Simple stopwatch',
    tags: ['setTimeout', 'localStorage'],
    status: 'planned',
    complexity: 'simple'
  }
]