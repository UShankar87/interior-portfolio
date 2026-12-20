import { useMemo, useState } from 'react';
import { PROJECTS, type InteriorProject, type ProjectCategory } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

const CATEGORIES: ProjectCategory[] = ['All', 'Apartments', 'Villas', 'Commercial'];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<InteriorProject | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-600">
            Selected Portfolio
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-stone-900 sm:text-4xl">
            Recent Work Across Bangalore
          </h2>
          <p className="mt-2 max-w-xl text-sm text-stone-600 sm:text-base">
            Click any project to inspect the full gallery, material palette, timeline, and
            approximate turnkey budget.
          </p>
        </div>

        {/* Category filter tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  isSelected
                    ? 'bg-stone-900 text-white'
                    : 'border border-stone-200 bg-white text-stone-600 hover:border-stone-400 hover:text-stone-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} onSelect={setActiveProject} />
        ))}
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
