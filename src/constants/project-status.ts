import { CheckCircle2, Clock2, CircleDashed, type LucideIcon } from 'lucide-react';

import type { ProjectStatus } from '@/types/project'

type ProjectStatusConfig = {
  label: ProjectStatus,
  icon: LucideIcon
}

export const PROJECT_STATUS: Record<ProjectStatus, ProjectStatusConfig> = {
  completed: {
    label: 'completed',
    icon: CheckCircle2
  },
  'in-progress': {
    label: 'in-progress',
    icon: Clock2
  },
  planned: {
    label: 'planned',
    icon: CircleDashed
  }
} satisfies Record<ProjectStatus, ProjectStatusConfig>