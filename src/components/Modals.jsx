import { useEffect } from 'react';
import { ArrowUpRight, Download, Printer, X } from 'lucide-react';
import { ACHIEVEMENTS, EXPERIENCE } from '../data/experience';
import { PROFILE, RESUME_TEXT } from '../data/profiles';
import { PROJECTS } from '../data/projects';
import { SKILL_GROUPS } from '../data/skills';
import { OpenChatArchitecturePreview, SafeImage } from './ProjectVisuals';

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
          {project.hasCustomVisual ? (
            <OpenChatArchitecturePreview />
          ) : (
            <SafeImage
              src={project.imageUrl}
              alt={project.imageAlt}
              fallbackTitle={project.title}
              className="w-full h-56 sm:h-64 object-cover"
            />
          )}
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

export function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadTxt = () => {
    const blob = new Blob([RESUME_TEXT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Abhishek_Kumar_Yadav_Resume.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 sm:p-6 print-only"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-surface border border-border-subtle rounded-md flex flex-col print-only"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-surface border-b border-border-subtle px-6 py-4 flex flex-wrap items-center justify-between gap-3 no-print">
          <h3 id="resume-modal-title" className="text-[16px] font-semibold text-on-surface">
            Resume Preview
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PROFILE.resumeUrl}
              download="Abhishek_Kumar_Yadav_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-primary text-on-primary text-[13px] font-medium hover:bg-primary/90 transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-border-strong bg-surface text-on-surface text-[13px] font-medium hover:bg-surface-container transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>Download .txt</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-border-strong bg-surface text-on-surface text-[13px] font-medium hover:bg-surface-container transition-colors whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex items-center justify-center w-9 h-9 rounded border border-border-subtle text-on-surface hover:bg-surface-container transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <article className="p-6 sm:p-8 flex flex-col gap-6 text-on-surface">
          <header className="border-b border-border-subtle pb-4 flex flex-col gap-1">
            <h1 className="font-headline text-[32px] leading-[36px] font-bold tracking-tight">
              {PROFILE.fullName}
            </h1>
            <p className="text-[15px] text-on-surface-variant">{PROFILE.headline}</p>
            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-on-surface-variant">
              <a href={`mailto:${PROFILE.email}`} className="underline text-on-surface">
                {PROFILE.email}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-on-surface"
              >
                github.com/{PROFILE.githubHandle}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-on-surface"
              >
                {PROFILE.linkedinLabel}
              </a>
            </div>
          </header>

          <section className="flex flex-col gap-1.5">
            <h2 className="text-[14px] font-semibold border-b border-border-subtle pb-1">
              Education
            </h2>
            <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
              <div className="text-[14px] font-medium">{PROFILE.education.institution}</div>
              <span className="text-[13px] font-mono tabular-nums text-on-surface-variant">
                {PROFILE.education.period}
              </span>
            </div>
            <p className="text-[14px] text-on-surface-variant">{PROFILE.education.degree}</p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-[14px] font-semibold border-b border-border-subtle pb-1">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-1 text-[13px]">
              {SKILL_GROUPS.map((group) => (
                <div key={group.title}>
                  <span className="font-semibold text-on-surface">{group.title}: </span>
                  <span className="text-on-surface-variant">{group.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-[14px] font-semibold border-b border-border-subtle pb-1">
              Projects
            </h2>
            <div className="flex flex-col gap-3 pt-1">
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="flex flex-col gap-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-[14px] font-semibold">
                      {proj.title}
                      {proj.kicker ? ` · ${proj.kicker}` : ''}
                    </span>
                    <span className="text-[12px] text-on-surface-variant">
                      {proj.stack.slice(0, 4).join(', ')}
                    </span>
                  </div>
                  <p className="text-[13px] leading-[20px] text-on-surface-variant">
                    {proj.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-[14px] font-semibold border-b border-border-subtle pb-1">
              Experience
            </h2>
            <div className="flex flex-col gap-2.5 pt-1">
              {EXPERIENCE.map((exp) => (
                <div key={exp.role}>
                  <div className="text-[14px] font-medium">
                    {exp.role}{' '}
                    <span className="font-normal text-on-surface-variant">
                      · {exp.organization}
                    </span>
                  </div>
                  <p className="text-[13px] text-on-surface-variant">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-[14px] font-semibold border-b border-border-subtle pb-1">
              Achievements
            </h2>
            <ul className="flex flex-col gap-1.5 pt-1 text-[13px] text-on-surface-variant">
              {ACHIEVEMENTS.map((ach) => (
                <li key={ach.title}>
                  <span className="font-medium text-on-surface">{ach.title}: </span>
                  {ach.description}
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
