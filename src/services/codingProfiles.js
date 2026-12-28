export async function fetchCodingProfiles(forceRefresh = false) {
  const url = forceRefresh
    ? '/api/portfolio-stats?refresh=true'
    : '/api/portfolio-stats';

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Could not reach live stats API.');
  }

  return res.json();
}
