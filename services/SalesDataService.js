// SalesDataService.js
// Simulated data-fetching service (in real Odoo, this would use RPC or ORM)

export const SalesDataService = {
    // Fetch sales data from API or cache (mocked)
    async fetchMetrics() {
      try {
        // Simulate remote fetch with delay
        const data = await fetch('/api/sales-metrics');
        return await data.json();
      } catch (e) {
        // Fallback to local cache if network fails
        return OfflineCacheService.load('salesMetrics') || [];
      }
    }
  };