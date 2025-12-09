'use client'

import { Project, StateCode } from '@/lib/types';
import ProjectCard from './ProjectCard';
import EmptyState from '../shared/EmptyState';
import { getStateName } from '@/lib/data/states';

interface ProjectListProps {
  selectedState: StateCode | null;
  projects: Project[];
}

export default function ProjectList({ selectedState, projects }: ProjectListProps) {
  const filteredProjects = selectedState
    ? projects.filter(p => p.state === selectedState)
    : projects;

  if (filteredProjects.length === 0) {
    return (
      <EmptyState
        message={selectedState
          ? `No projects found in ${getStateName(selectedState)}`
          : 'No projects found'
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6">
      {filteredProjects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </div>
  );
}
