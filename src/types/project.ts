export type ProjectStatus = 'completed' | 'in-progress' | 'planned'

export type ProjectComplexity = 
  | 'simple'
  | 'moderate'
  | 'complex'
  | 'showcase'

export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];

  status: ProjectStatus;
  complexity: ProjectComplexity
}