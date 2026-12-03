export function filterUsage(rows, filters = {}) {
  const { from, to, services, search = '' } = filters;
  const needle = search.trim().toLowerCase();
  return rows.filter((row) => {
    if (from && row.date < from) return false;
    if (to && row.date > to) return false;
    if (Array.isArray(services) && !services.includes(row.service)) return false;
    return !needle || `${row.service} ${row.region} ${row.date}`.toLowerCase().includes(needle);
  });
}
export function aggregateUsage(rows) {
  return rows.reduce((sum, row) => ({requests: sum.requests + row.requests, errors: sum.errors + row.errors,
    cost: sum.cost + row.cost_usd, latency: sum.latency + (row.p95_ms || 0), count: sum.count + 1}),
    {requests: 0, errors: 0, cost: 0, latency: 0, count: 0});
}
