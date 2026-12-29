import { PROFILE } from '../data/profiles';

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border-subtle py-8 no-print">
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="text-[18px] leading-[26px] font-semibold text-on-surface">
            {PROFILE.fullName}
          </div>
          <div className="text-[14px] leading-[22px] text-on-surface-variant">
            {PROFILE.headline}
          </div>
          <div className="text-[12px] leading-[18px] font-medium font-mono text-on-surface-variant">
            Simple is Sexy
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] font-medium text-on-surface underline underline-offset-4 hover:text-on-surface-variant transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] font-medium text-on-surface underline underline-offset-4 hover:text-on-surface-variant transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-[14px] font-medium text-on-surface underline underline-offset-4 hover:text-on-surface-variant transition-colors"
          >
            {PROFILE.email}
          </a>
          <span className="text-[12px] font-medium font-mono tabular-nums text-on-surface-variant">
            &copy; 2026 {PROFILE.fullName}
          </span>
        </div>
      </div>
    </footer>
  );
}
