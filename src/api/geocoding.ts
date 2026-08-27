import type { City } from "../types/City.ts";
import type { GeocodingResult } from "../types/Weather.ts";

export async function geocode(name: string): Promise<City | null> {
  const url =
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}` +
    `&count=1&language=es&format=json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`El servicio de geocodificación respondió ${res.status}`);
  const data: unknown = await res.json();
  const results = (data as { results?: GeocodingResult[] }).results;
  const first = results?.[0];
  if (!first) return null;
  return {
    name: first.name,
    latitude: first.latitude,
    longitude: first.longitude,
    country: first.country,
  };
}