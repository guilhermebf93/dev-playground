import type { Project } from '@/types/project'

export const projects: Project[] = [
  {
    slug: 'password-generator',
    title: '🔑 Password Generator',
    description: 'Generate secure random passwords',
    tags: ['String', 'Shuffle', 'Validation'],
    status: 'completed',
    complexity: 'simple'
  },
  {
    slug: 'stopwatch',
    title: '⏱️ Stopwatch',
    description: 'Track time with laps and history',
    tags: ['Timers', 'Custom Hooks'],
    status: 'completed',
    complexity: 'simple'
  }
]