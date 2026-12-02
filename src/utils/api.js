const BASE = "https://api.openweathermap.org/data/2.5";
const API_KEY = import.meta.env.VITE_OWM_API_KEY;
const TTL_MS = 10 * 60 * 1000; // OpenWeather data changes slowly; 10 min is plenty

// key -> { ts, promise }. Caching the *promise* also de-duplicates in-flight
// requests: Hourly and Weekly forecast for the same city share one network call.
const cache = new Map();

const request = (path, city, { force = false } = {}) => {
  const key = `${path}:${city.trim().toLowerCase()}`;
  const hit = cache.get(key);
  if (!force && hit && Date.now() - hit.ts < TTL_MS) return hit.promise;

  const url = `${BASE}/${path}?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;
  const promise = fetch(url).then((res) => {
    if (!res.ok) throw new Error(`OpenWeather ${res.status}`);
    return res.json();
  });
  cache.set(key, { ts: Date.now(), promise });
  // never cache failures
  promise.catch(() => {
    if (cache.get(key)?.promise === promise) cache.delete(key);
  });
  return promise;
};

export const fetchCurrent = (city, opts) => request("weather", city, opts);
export const fetchForecast = (city, opts) => request("forecast", city, opts);
