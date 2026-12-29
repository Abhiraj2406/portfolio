import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { SafeImage } from './ProjectVisuals';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 sm:p-6 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-surface border border-border-subtle rounded-md flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-surface border-b border-border-subtle px-6 py-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="text-[12px] font-medium text-on-surface-variant flex items-center gap-2">
              <span>{project.category}</span>
              {project.kicker && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{project.kicker}</span>
                </>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="font-headline text-[28px] leading-[34px] font-semibold text-on-surface mt-0.5"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-border-subtle text-on-surface hover:bg-surface-container shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="border-b border-border-subtle">
          <SafeImage
            src={project.imageUrl}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            className="w-full h-56 sm:h-64 object-cover"
          />
        </div>

        <div className="p-6 flex flex-col gap-5">
          {project.subtitle && (
            <p className="text-[16px] font-medium text-on-surface">{project.subtitle}</p>
          )}

          <p className="text-[14px] leading-[23px] text-on-surface-variant">{project.description}</p>

          <div className="border-t border-border-subtle pt-4 flex flex-col gap-2">
            <h4 className="text-[14px] font-semibold text-on-surface">System Architecture</h4>
            <p className="text-[14px] leading-[23px] text-on-surface-variant">
              {project.architectureNotes}
            </p>
          </div>

          {project.highlights && project.highlights.length > 0 && (
            <div className="border-t border-border-subtle pt-4 flex flex-col gap-2.5">
              <h4 className="text-[14px] font-semibold text-on-surface">Key Capabilities</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13px] text-on-surface">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="text-on-surface-variant" aria-hidden="true">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="border-t border-border-subtle pt-4 flex flex-col gap-2.5">
            <h4 className="text-[14px] font-semibold text-on-surface">Technology Stack</h4>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded bg-surface-container border border-border-subtle text-[12px] font-medium text-on-surface"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-border-subtle pt-4 flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded bg-primary text-on-primary text-[14px] font-medium hover:bg-primary/90 transition-colors"
            >
              <span>View GitHub Repository</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded bg-surface border border-border-strong text-on-surface text-[14px] font-medium hover:bg-surface-container transition-colors"
              >
                <span>View Live Demo</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

