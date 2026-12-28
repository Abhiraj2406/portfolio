import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS } from '../data/projects';
import { OpenChatArchitecturePreview, SafeImage } from './ProjectVisuals';

export function Projects({ onSelectProject }) {
  const [projectFilter, setProjectFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === projectFilter);
  }, [projectFilter]);

  return (
    <section
      id="projects"
      className="bg-surface-container border-b border-border-subtle py-16"
    >
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-[32px] leading-[40px] tracking-[-0.4px] font-semibold text-on-surface">
              Featured Projects
            </h2>
            <p className="text-[14px] leading-[22px] text-on-surface-variant">
              Selected full-stack and frontend engineering projects with verified repositories.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex items-center gap-1 p-1 bg-surface border border-border-subtle rounded-md"
          >
            {PROJECT_FILTERS.map((filter) => {
              const active = projectFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setProjectFilter(filter)}
                  className={`px-3 py-1.5 text-[13px] font-medium rounded transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="bg-surface border border-border-subtle rounded-md overflow-hidden flex flex-col h-full transition-colors hover:border-border-strong"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="block w-full text-left focus-visible:outline-offset-[-2px]"
                aria-label={`Inspect ${project.title} details`}
              >
                {project.hasCustomVisual ? (
                  <OpenChatArchitecturePreview />
                ) : (
                  <SafeImage
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="w-full h-52 object-cover border-b border-border-subtle"
                  />
                )}
              </button>

              <div className="p-gutter-lg flex flex-col gap-4 flex-1">
                <div className="flex flex-col gap-1">
                  <div className="text-[12px] font-medium text-on-surface-variant flex items-center gap-2">
                    <span>{project.category}</span>
                    {project.kicker && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-on-surface">{project.kicker}</span>
                      </>
                    )}
                  </div>
                  <h3 className="text-[20px] leading-[28px] font-semibold text-on-surface">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left hover:underline underline-offset-4"
                    >
                      {project.title}
                    </button>
                  </h3>
                  {project.id === 'sakshya' && project.subtitle && (
                    <p className="text-[14px] font-medium text-on-surface">
                      {project.subtitle}
                    </p>
                  )}
                </div>

                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  {project.description}
                </p>

                {project.id === 'sakshya' && project.highlights && (
                  <ul className="grid grid-cols-2 gap-1.5 border-y border-border-subtle py-3 text-[12px] font-medium text-on-surface">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-1.5">
                        <span aria-hidden="true" className="text-on-surface-variant">
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded bg-surface-container text-[12px] font-medium text-on-surface"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <footer className="mt-auto pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle">
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[14px] font-medium text-on-surface underline underline-offset-4 hover:text-on-surface-variant transition-colors"
                    >
                      <span>
                        {project.id === 'sakshya'
                          ? 'View GitHub Repository'
                          : 'GitHub Repository'}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[14px] font-medium text-on-surface underline underline-offset-4 hover:text-on-surface-variant transition-colors"
                      >
                        <span>View Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-[13px] font-medium text-on-surface-variant hover:text-on-surface transition-colors"
                  >
                    Details
                  </button>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
