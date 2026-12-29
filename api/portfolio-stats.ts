import type { IncomingMessage, ServerResponse } from 'node:http';
import { getPortfolioStats } from '../server.ts';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Method not allowed.' }));
    return;
  }

  try {
    const url = new URL(req.url ?? '/', 'https://localhost');
    const stats = await getPortfolioStats(url.searchParams.get('refresh') === 'true');
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(stats));
  } catch {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Unable to retrieve platform statistics.' }));
  }
}
