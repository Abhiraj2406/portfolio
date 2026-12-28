import { ArrowUpRight, GitFork, Star } from 'lucide-react';
import { OPEN_SOURCE_HIGHLIGHTS } from '../data/experience';
import { PROFILE } from '../data/profiles';

export function OpenSource({ repos = [] }) {
  return (
    <section
      id="open-source"
      className="bg-surface-container border-b border-border-subtle py-16"
    >
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-[32px] leading-[40px] tracking-[-0.4px] font-semibold text-on-surface">
              Open Source Contributions
            </h2>
            <p className="text-[14px] leading-[22px] text-on-surface-variant">
              Detailed engineering contributions to community-maintained software.
            </p>
          </div>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[14px] font-medium text-on-surface underline underline-offset-4 hover:text-on-surface-variant transition-colors"
          >
            <span>Browse GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {OPEN_SOURCE_HIGHLIGHTS.map((entry) => (
            <article
              key={entry.title}
              className="bg-surface border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-2"
            >
              <div className="text-[12px] font-medium text-on-surface-variant">
                {entry.scope}
              </div>
              <h3 className="text-[18px] leading-[26px] font-semibold text-on-surface">
                {entry.title}
              </h3>
              <p className="text-[14px] leading-[22px] text-on-surface-variant">
                {entry.description}
              </p>
            </article>
          ))}
        </div>

        {repos.length > 0 && (
          <div className="flex flex-col gap-3">
            <h3 className="text-[15px] font-semibold text-on-surface">
              Recently Updated Public Repositories
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {repos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-surface border border-border-subtle rounded-md p-4 flex flex-col gap-2 hover:border-border-strong transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[14px] font-semibold text-on-surface truncate">
                      {repo.name}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-on-surface-variant shrink-0 mt-0.5" />
                  </div>
                  {repo.description && (
                    <p className="text-[13px] leading-[20px] text-on-surface-variant line-clamp-2">
                      {repo.description}
                    </p>
                  )}
                  <div className="mt-auto pt-2 flex items-center gap-3 text-[12px] text-on-surface-variant font-mono tabular-nums">
                    {repo.language && (
                      <span className="font-sans">{repo.language}</span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      {repo.stars}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="w-3 h-3" />
                      {repo.forks}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
