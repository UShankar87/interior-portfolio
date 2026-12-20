import { ArrowUpRight, MapPin } from 'lucide-react';
import type { InteriorProject } from '../data/projects';

interface ProjectCardProps {
  project: InteriorProject;
  onSelect: (project: InteriorProject) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-stone-200 text-left focus:outline-none focus:ring-2 focus:ring-terracotta-500"
      >
        <img
          src={project.coverImage}
          alt={`${project.title} in ${project.location}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-stone-900/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
          {project.category}
        </span>
      </button>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-terracotta-600">
            <MapPin className="h-3.5 w-3.5" />
            <span>{project.location}</span>
          </div>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-stone-900">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-600">
            {project.summary}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4 text-xs text-stone-500">
          <div className="flex gap-3">
            <span>{project.areaSqFt.toLocaleString('en-IN')} sq.ft</span>
            <span>•</span>
            <span>{project.budgetRange}</span>
          </div>
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1 font-semibold text-stone-900 transition-colors hover:text-terracotta-600"
          >
            <span>View</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
