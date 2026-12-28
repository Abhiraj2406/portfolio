import { ArrowUpRight, RefreshCw } from 'lucide-react';
import { CP_PLATFORMS, PROFILE } from '../data/profiles';

function RatingSparkline({ points }) {
  if (!points || points.length < 2) return null;
  const values = points.map((p) => p.rating);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(max - min, 1);
  const width = 200;
  const height = 44;
  const pad = 4;

  const coords = points.map((pt, idx) => {
    const x = pad + (idx / (points.length - 1)) * (width - pad * 2);
    const y = height - pad - ((pt.rating - min) / span) * (height - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  return (
    <div className="pt-2 border-t border-border-subtle">
      <div className="flex items-center justify-between text-[11px] text-on-surface-variant mb-1">
        <span>Recent contests ({points.length})</span>
        <span className="font-mono tabular-nums">
          {min}–{max}
        </span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-11 overflow-visible"
        role="img"
        aria-label="Codeforces recent contest rating trend"
      >
        <polyline
          fill="none"
          stroke="#111827"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={coords.join(' ')}
        />
        {points.map((pt, idx) => {
          const x = pad + (idx / (points.length - 1)) * (width - pad * 2);
          const y = height - pad - ((pt.rating - min) / span) * (height - pad * 2);
          return (
            <circle key={`${pt.date}-${idx}`} cx={x} cy={y} r="2.25" fill="#111827">
              <title>{`${pt.contestName}: ${pt.rating}`}</title>
            </circle>
          );
        })}
      </svg>
    </div>
  );
}

export function CompetitiveProgramming({ stats, loading, refreshing, error, onRefresh }) {
  const cf = stats?.codeforces;
  const lc = stats?.leetcode;
  const cc = stats?.codechef;
  const gh = stats?.github;

  const cfRating = cf?.rating ?? 1082;
  const cfMaxRating = cf?.maxRating ?? 1082;

  const ghRepos = gh?.publicRepos ?? 19;
  const ghFollowers = gh?.followers ?? 5;
  const ghFollowing = gh?.following ?? 6;
  const ghSelected = gh?.selectedReposCount ?? 5;

  const formattedUpdated = stats?.fetchedAt
    ? new Date(stats.fetchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : null;

  return (
    <section
      id="competitive-programming"
      className="bg-surface border-b border-border-subtle py-16"
    >
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-[32px] leading-[40px] tracking-[-0.4px] font-semibold text-on-surface">
              Competitive Programming Dashboard
            </h2>
            <p className="text-[14px] leading-[22px] text-on-surface-variant">
              My problem-solving journey across leading coding platforms.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[12px] font-medium text-on-surface-variant">
              {loading
                ? 'Loading stats…'
                : formattedUpdated
                ? `Cached server API (1h TTL) · Updated ${formattedUpdated}`
                : 'Live server-cached APIs (1h TTL)'}
            </span>
            <button
              type="button"
              onClick={onRefresh}
              disabled={refreshing || loading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-border-strong bg-surface text-on-surface text-[12px] font-medium hover:bg-surface-container disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              <span>{refreshing ? 'Refreshing' : 'Refresh'}</span>
            </button>
          </div>
        </div>

        {error && (
          <div
            role="status"
            className="rounded border border-border-strong bg-surface-container px-4 py-3 text-[13px] text-on-surface"
          >
            {error} Showing last verified baseline figures.
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {CP_PLATFORMS.map((platform) => {
            const isLive =
              (platform.key === 'leetcode' && lc?.source === 'live') ||
              (platform.key === 'codeforces' && cf?.source === 'live') ||
              (platform.key === 'codechef' && cc?.source === 'live');

            const sourceLabel =
              platform.key === 'gfg'
                ? 'Profile Link'
                : isLive
                ? 'Live'
                : platform.key === 'codeforces'
                ? 'Snapshot'
                : 'Profile';

            return (
              <article
                key={platform.key}
                className="bg-surface-container border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2 border-b border-border-subtle pb-3">
                  <div className="min-w-0">
                    <h3 className="text-[18px] leading-[26px] font-semibold text-on-surface">
                      {platform.name}
                    </h3>
                    <span className="text-[12px] font-medium text-on-surface-variant font-mono">
                      {platform.handle}
                    </span>
                  </div>
                  <span className="text-[12px] font-medium text-on-surface-variant shrink-0">
                    {sourceLabel}
                  </span>
                </div>

                {platform.key === 'leetcode' &&
                lc?.source === 'live' &&
                typeof lc.totalSolved === 'number' ? (
                  <div className="flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <div className="text-[12px] text-on-surface-variant">Solved</div>
                        <div className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface font-mono tabular-nums">
                          {lc.totalSolved}
                        </div>
                      </div>
                      <div>
                        <div className="text-[12px] text-on-surface-variant">
                          {typeof lc.contestRating === 'number' ? 'Rating' : 'Acceptance'}
                        </div>
                        <div className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface font-mono tabular-nums">
                          {typeof lc.contestRating === 'number'
                            ? lc.contestRating
                            : typeof lc.acceptanceRate === 'number'
                            ? `${lc.acceptanceRate}%`
                            : '—'}
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border-subtle text-[12px]">
                      <div>
                        <div className="text-on-surface-variant">Easy</div>
                        <div className="font-mono tabular-nums font-medium text-on-surface">
                          {lc.easySolved ?? 0}
                        </div>
                      </div>
                      <div>
                        <div className="text-on-surface-variant">Med</div>
                        <div className="font-mono tabular-nums font-medium text-on-surface">
                          {lc.mediumSolved ?? 0}
                        </div>
                      </div>
                      <div>
                        <div className="text-on-surface-variant">Hard</div>
                        <div className="font-mono tabular-nums font-medium text-on-surface">
                          {lc.hardSolved ?? 0}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : platform.key === 'codeforces' ? (
                  <div className="flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <div className="text-[12px] text-on-surface-variant">Current Rating</div>
                        <div className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface font-mono tabular-nums">
                          {cfRating}
                        </div>
                      </div>
                      <div>
                        <div className="text-[12px] text-on-surface-variant">Max Rating</div>
                        <div className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface font-mono tabular-nums">
                          {cfMaxRating}
                        </div>
                      </div>
                    </div>
                    {cf?.rank && (
                      <div className="text-[12px] text-on-surface-variant capitalize">
                        Rank: <span className="text-on-surface font-medium">{cf.rank}</span>
                      </div>
                    )}
                    {cf?.ratingHistory && cf.ratingHistory.length >= 2 && (
                      <RatingSparkline points={cf.ratingHistory} />
                    )}
                  </div>
                ) : platform.key === 'codechef' &&
                  cc?.source === 'live' &&
                  typeof cc.rating === 'number' ? (
                  <div className="flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <div className="text-[12px] text-on-surface-variant">Current Rating</div>
                        <div className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface font-mono tabular-nums">
                          {cc.rating}
                        </div>
                      </div>
                      <div>
                        <div className="text-[12px] text-on-surface-variant">Max Rating</div>
                        <div className="font-headline text-[24px] leading-[30px] font-semibold text-on-surface font-mono tabular-nums">
                          {cc.maxRating ?? cc.rating}
                        </div>
                      </div>
                    </div>
                    {cc.stars && (
                      <div className="text-[12px] text-on-surface-variant">
                        Division tier: <span className="text-on-surface font-medium">{cc.stars}</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    {platform.fallbackDescription}
                  </p>
                )}

                <a
                  href={platform.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto pt-3 inline-flex items-center gap-1 text-[14px] font-medium text-on-surface underline underline-offset-4 hover:text-on-surface-variant transition-colors"
                >
                  <span>{platform.cta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </article>
            );
          })}
        </div>

        <div className="bg-surface border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-2">
              <h3 className="text-[18px] leading-[26px] font-semibold text-on-surface">
                GitHub Activity — @{PROFILE.githubHandle}
              </h3>
              {gh && (
                <span className="text-[12px] text-on-surface-variant">
                  · {gh.source === 'live' ? 'Live' : 'Verified snapshot'}
                </span>
              )}
            </div>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[14px] font-medium text-on-surface underline underline-offset-4 hover:text-on-surface-variant transition-colors"
            >
              <span>View GitHub Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-surface-container rounded p-4">
              <div className="text-[12px] font-medium text-on-surface-variant">
                Public Repositories
              </div>
              <div className="font-headline text-[28px] leading-[34px] font-semibold text-on-surface font-mono tabular-nums mt-1">
                {ghRepos}
              </div>
            </div>
            <div className="bg-surface-container rounded p-4">
              <div className="text-[12px] font-medium text-on-surface-variant">Followers</div>
              <div className="font-headline text-[28px] leading-[34px] font-semibold text-on-surface font-mono tabular-nums mt-1">
                {ghFollowers}
              </div>
            </div>
            <div className="bg-surface-container rounded p-4">
              <div className="text-[12px] font-medium text-on-surface-variant">Following</div>
              <div className="font-headline text-[28px] leading-[34px] font-semibold text-on-surface font-mono tabular-nums mt-1">
                {ghFollowing}
              </div>
            </div>
            <div className="bg-surface-container rounded p-4">
              <div className="text-[12px] font-medium text-on-surface-variant">Selected Repos</div>
              <div className="font-headline text-[28px] leading-[34px] font-semibold text-on-surface font-mono tabular-nums mt-1">
                {ghSelected}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
