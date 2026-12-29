import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour TTL
const REFRESH_COOLDOWN_MS = 30 * 1000; // Prevent upstream spam
const FETCH_TIMEOUT_MS = 6000;

interface CodeforcesRatingPoint {
  contestName: string;
  rating: number;
  rank: number;
  date: string;
}

interface CodeforcesData {
  handle: string;
  source: 'live' | 'snapshot';
  rating: number;
  maxRating: number;
  rank?: string;
  maxRank?: string;
  contestsCount?: number;
  totalSolved?: number;
  ratingHistory: CodeforcesRatingPoint[];
}

interface LeetCodeData {
  handle: string;
  source: 'live' | 'unavailable';
  totalSolved?: number;
  easySolved?: number;
  mediumSolved?: number;
  hardSolved?: number;
  totalSubmissions?: number;
  acceptanceRate?: number;
  contestRating?: number;
  globalRanking?: number;
  attendedContests?: number;
}

interface CodeChefData {
  handle: string;
  source: 'live' | 'unavailable';
  rating?: number;
  maxRating?: number;
  stars?: string;
  globalRank?: number;
  countryRank?: number;
  totalSolved?: number;
}

interface GeeksForGeeksData {
  handle: string;
  source: 'live' | 'unavailable';
  totalSolved?: number;
  easySolved?: number;
  mediumSolved?: number;
  hardSolved?: number;
}

interface GitHubRepo {
  name: string;
  description: string;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
}

interface GitHubData {
  handle: string;
  source: 'live' | 'snapshot';
  publicRepos: number;
  selectedReposCount: number;
  repos: GitHubRepo[];
}

interface StatsPayload {
  fetchedAt: string;
  cacheTtlSeconds: number;
  codeforces: CodeforcesData;
  leetcode: LeetCodeData;
  codechef: CodeChefData;
  gfg: GeeksForGeeksData;
  github: GitHubData;
}

let cachedStats: StatsPayload | null = null;
let lastFetchTimestamp = 0;

async function fetchWithTimeout(url: string, init: RequestInit = {}): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchCodeforces(): Promise<CodeforcesData> {
  const handle = 'Abhi_yadav_06';
  const fallback: CodeforcesData = {
    handle,
    source: 'snapshot',
    rating: 1082,
    maxRating: 1082,
    ratingHistory: [],
  };

  try {
    const [infoRes, ratingRes, statusRes] = await Promise.all([
      fetchWithTimeout(`https://codeforces.com/api/user.info?handles=${encodeURIComponent(handle)}`),
      fetchWithTimeout(`https://codeforces.com/api/user.rating?handle=${encodeURIComponent(handle)}`),
      fetchWithTimeout(`https://codeforces.com/api/user.status?handle=${encodeURIComponent(handle)}&from=1&count=10000`),
    ]);

    if (!infoRes.ok) return fallback;
    const infoJson = await infoRes.json() as {
      status?: string;
      result?: Array<{
        rating?: number;
        maxRating?: number;
        rank?: string;
        maxRank?: string;
      }>;
    };

    if (infoJson.status !== 'OK' || !Array.isArray(infoJson.result) || infoJson.result.length === 0) {
      return fallback;
    }

    const user = infoJson.result[0];
    let ratingHistory: CodeforcesRatingPoint[] = [];

    if (ratingRes.ok) {
      const ratingJson = await ratingRes.json() as {
        status?: string;
        result?: Array<{
          contestName?: string;
          newRating?: number;
          rank?: number;
          ratingUpdateTimeSeconds?: number;
        }>;
      };
      if (ratingJson.status === 'OK' && Array.isArray(ratingJson.result)) {
        ratingHistory = ratingJson.result.slice(-12).map((item) => ({
          contestName: item.contestName ?? 'Contest',
          rating: item.newRating ?? 0,
          rank: item.rank ?? 0,
          date: item.ratingUpdateTimeSeconds
            ? new Date(item.ratingUpdateTimeSeconds * 1000).toISOString().slice(0, 10)
            : '',
        }));
      }
    }

    let totalSolved: number | undefined;
    if (statusRes.ok) {
      const statusJson = await statusRes.json() as {
        status?: string;
        result?: Array<{
          verdict?: string;
          problem?: { contestId?: number; index?: string };
        }>;
      };
      if (statusJson.status === 'OK' && Array.isArray(statusJson.result)) {
        const solved = new Set(
          statusJson.result
            .filter((submission) => submission.verdict === 'OK' && submission.problem)
            .map((submission) => `${submission.problem?.contestId ?? ''}-${submission.problem?.index ?? ''}`)
        );
        totalSolved = solved.size;
      }
    }

    return {
      handle,
      source: 'live',
      rating: typeof user.rating === 'number' ? user.rating : fallback.rating,
      maxRating: typeof user.maxRating === 'number' ? user.maxRating : fallback.maxRating,
      rank: user.rank,
      maxRank: user.maxRank,
      contestsCount: ratingHistory.length || undefined,
      totalSolved,
      ratingHistory,
    };
  } catch {
    return fallback;
  }
}

async function fetchLeetCode(): Promise<LeetCodeData> {
  const handle = 'MadXAbhi';
  const query = `
    query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        submitStats: submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
            submissions
          }
          totalSubmissionNum {
            difficulty
            count
            submissions
          }
        }
      }
      userContestRanking(username: $username) {
        attendedContestsCount
        rating
        globalRanking
      }
    }
  `;

  try {
    const res = await fetchWithTimeout('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Referer': `https://leetcode.com/u/${handle}/`,
      },
      body: JSON.stringify({ query, variables: { username: handle } }),
    });

    if (!res.ok) return { handle, source: 'unavailable' };

    const json = await res.json() as {
      data?: {
        matchedUser?: {
          submitStats?: {
            acSubmissionNum?: Array<{ difficulty: string; count: number; submissions: number }>;
            totalSubmissionNum?: Array<{ difficulty: string; count: number; submissions: number }>;
          };
        };
        userContestRanking?: {
          attendedContestsCount?: number;
          rating?: number;
          globalRanking?: number;
        } | null;
      };
    };

    const ac = json.data?.matchedUser?.submitStats?.acSubmissionNum;
    const total = json.data?.matchedUser?.submitStats?.totalSubmissionNum;
    if (!ac || !Array.isArray(ac)) return { handle, source: 'unavailable' };

    const findCount = (arr: Array<{ difficulty: string; count: number }>, key: string) =>
      arr.find((x) => x.difficulty === key)?.count;
    const findSubs = (arr: Array<{ difficulty: string; submissions: number }>, key: string) =>
      arr.find((x) => x.difficulty === key)?.submissions;

    const totalSolved = findCount(ac, 'All');
    const easySolved = findCount(ac, 'Easy');
    const mediumSolved = findCount(ac, 'Medium');
    const hardSolved = findCount(ac, 'Hard');
    const acSubs = findSubs(ac, 'All');
    const totalSubs = total ? findSubs(total, 'All') : undefined;
    const acceptanceRate =
      typeof acSubs === 'number' && typeof totalSubs === 'number' && totalSubs > 0
        ? Math.round((acSubs / totalSubs) * 1000) / 10
        : undefined;

    const contest = json.data?.userContestRanking;
    return {
      handle,
      source: 'live',
      totalSolved,
      easySolved,
      mediumSolved,
      hardSolved,
      totalSubmissions: totalSubs,
      acceptanceRate,
      contestRating: contest?.rating ? Math.round(contest.rating) : undefined,
      globalRanking: contest?.globalRanking,
      attendedContests: contest?.attendedContestsCount,
    };
  } catch {
    return { handle, source: 'unavailable' };
  }
}

async function fetchCodeChef(): Promise<CodeChefData> {
  const handle = 'mad_x_abhi';
  const fallback: CodeChefData = { handle, source: 'unavailable', totalSolved: 51 };
  try {
    const res = await fetchWithTimeout(`https://www.codechef.com/users/${encodeURIComponent(handle)}`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; PortfolioStatsFetcher/1.0)',
      },
    });
    if (!res.ok) return fallback;
    const html = await res.text();

    const ratingMatch = html.match(/class="rating-number"[^>]*>\s*(\d+)/i);
    const highestMatch = html.match(/Highest Rating\s*(\d+)/i);
    const starsMatch = html.match(/class="rating-star"[^>]*>([\s\S]*?)<\/span>/i);
    const solvedMatch = html.match(/Total Problems Solved[\s\S]{0,300}?(\d[\d,]*)/i);

    if (!ratingMatch) return { ...fallback, totalSolved: solvedMatch ? Number(solvedMatch[1].replace(/,/g, '')) : fallback.totalSolved };

    const rawStars = starsMatch ? starsMatch[1].replace(/<[^>]+>/g, '').trim() : undefined;
    const starCount = rawStars ? rawStars.replace(/[^★]/g, '').length : 0;

    return {
      handle,
      source: 'live',
      rating: Number(ratingMatch[1]),
      maxRating: highestMatch ? Number(highestMatch[1]) : Number(ratingMatch[1]),
      totalSolved: solvedMatch ? Number(solvedMatch[1].replace(/,/g, '')) : fallback.totalSolved,
      stars: starCount > 0 ? `${starCount}★` : undefined,
    };
  } catch {
    return fallback;
  }
}

async function fetchGeeksForGeeks(): Promise<GeeksForGeeksData> {
  const handle = 'madxabhi';
  try {
    const res = await fetchWithTimeout(`https://gfg-stats.tashif.codes/${encodeURIComponent(handle)}`);
    if (!res.ok) return { handle, source: 'unavailable' };
    const data = await res.json() as {
      totalProblemsSolved?: unknown;
      Easy?: unknown;
      Medium?: unknown;
      Hard?: unknown;
    };
    const totalSolved = Number(data.totalProblemsSolved);
    if (!Number.isFinite(totalSolved)) return { handle, source: 'unavailable' };
    return {
      handle,
      source: 'live',
      totalSolved,
      easySolved: Number.isFinite(Number(data.Easy)) ? Number(data.Easy) : undefined,
      mediumSolved: Number.isFinite(Number(data.Medium)) ? Number(data.Medium) : undefined,
      hardSolved: Number.isFinite(Number(data.Hard)) ? Number(data.Hard) : undefined,
    };
  } catch {
    return { handle, source: 'unavailable' };
  }
}

async function fetchGitHub(): Promise<GitHubData> {
  const handle = 'Abhiraj2406';
  const fallback: GitHubData = {
    handle,
    source: 'snapshot',
    publicRepos: 19,
    selectedReposCount: 5,
    repos: [],
  };

  try {
    const headers: Record<string, string> = {
      'Accept': 'application/vnd.github+json',
      'User-Agent': 'Abhishek-Portfolio-App',
    };
    const [profileRes, reposRes] = await Promise.all([
      fetchWithTimeout(`https://api.github.com/users/${encodeURIComponent(handle)}`, { headers }),
      fetchWithTimeout(`https://api.github.com/users/${encodeURIComponent(handle)}/repos?sort=updated&per_page=8`, { headers }),
    ]);

    if (!profileRes.ok) return fallback;
    const profile = await profileRes.json() as {
      public_repos?: number;
    };

    let repos: GitHubRepo[] = [];
    if (reposRes.ok) {
      const reposJson = await reposRes.json() as Array<{
        name: string;
        description: string | null;
        html_url: string;
        homepage: string | null;
        language: string | null;
        stargazers_count: number;
        forks_count: number;
        updated_at: string;
        fork: boolean;
      }>;
      if (Array.isArray(reposJson)) {
        repos = reposJson
          .filter((r) => !r.fork)
          .slice(0, 6)
          .map((r) => ({
            name: r.name,
            description: r.description ?? '',
            url: r.html_url,
            homepage: r.homepage || null,
            language: r.language,
            stars: r.stargazers_count ?? 0,
            forks: r.forks_count ?? 0,
            updatedAt: r.updated_at ? r.updated_at.slice(0, 10) : '',
          }));
      }
    }

    return {
      handle,
      source: 'live',
      publicRepos: typeof profile.public_repos === 'number' ? profile.public_repos : fallback.publicRepos,
      selectedReposCount: repos.length > 0 ? Math.min(repos.length, 5) : 5,
      repos,
    };
  } catch {
    return fallback;
  }
}

export async function getPortfolioStats(forceRefresh: boolean): Promise<StatsPayload> {
  const now = Date.now();
  const isFresh = cachedStats !== null && now - lastFetchTimestamp < CACHE_TTL_MS;
  const isCoolingDown = cachedStats !== null && now - lastFetchTimestamp < REFRESH_COOLDOWN_MS;

  if (isFresh && (!forceRefresh || isCoolingDown)) {
    return cachedStats as StatsPayload;
  }

  const [codeforces, leetcode, codechef, gfg, github] = await Promise.all([
    fetchCodeforces(),
    fetchLeetCode(),
    fetchCodeChef(),
    fetchGeeksForGeeks(),
    fetchGitHub(),
  ]);

  cachedStats = {
    fetchedAt: new Date(now).toISOString(),
    cacheTtlSeconds: CACHE_TTL_MS / 1000,
    codeforces,
    leetcode,
    codechef,
    gfg,
    github,
  };
  lastFetchTimestamp = now;
  return cachedStats;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/portfolio-stats', async (req, res) => {
    try {
      const forceRefresh = req.query.refresh === 'true';
      const data = await getPortfolioStats(forceRefresh);
      res.setHeader('Cache-Control', 'public, max-age=300');
      res.json(data);
    } catch {
      res.status(500).json({ error: 'Unable to retrieve platform statistics.' });
    }
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  const distDir = path.resolve(__dirname, 'dist');
  const isProd = process.env.NODE_ENV === 'production' || fs.existsSync(path.join(distDir, 'index.html')) && process.env.VITE_DEV !== 'true';

  if (process.env.NODE_ENV !== 'production' && (!isProd || process.argv.some((a) => a.includes('tsx')))) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${port}`);
  });
}

const isDirectExecution = process.argv[1]
  ? path.resolve(process.argv[1]) === __filename
  : false;

if (isDirectExecution) {
  startServer().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
}
