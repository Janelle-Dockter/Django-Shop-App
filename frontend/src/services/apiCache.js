const cache = new Map();
const CACHE_TIME_MS = 5 * 60 * 1000;

export function cachedRequest(key, fetcher) {
  const cached = cache.get(key);

  if (cached && cached.expiresAt > Date.now()) {
    return cached.promise;
  }

  const promise = fetcher().catch((error) => {
    cache.delete(key);
    throw error;
  });

  cache.set(key, {
    promise,
    expiresAt: Date.now() + CACHE_TIME_MS,
  });

  return promise;
}