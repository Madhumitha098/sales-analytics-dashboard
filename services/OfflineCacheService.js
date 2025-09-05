// OfflineCacheService.js
// Simple localStorage-based cache handler for offline use

export const OfflineCacheService = {
    // Save JSON data to localStorage under a given key
    save(key, data) {
      localStorage.setItem(key, JSON.stringify(data));
    },
  
    // Load JSON data from localStorage
    load(key) {
      return JSON.parse(localStorage.getItem(key));
    }
  };