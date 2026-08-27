import type { City, Unit } from "./types.ts";

interface GeocodingResult {
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
}

export async function geocode(name: string): Promise<City | null> {
  const url =
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}` +
    `&count=1&language=es&format=json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`El servicio de geocodificación respondió ${res.status}`);
  const data: unknown = await res.json();
  const results = (
    data as { results?: GeocodingResult[] }
  ).results;
  const first = results?.[0];
  if (!first) return null;
  return {
    name: first.name,
    latitude: first.latitude,
    longitude: first.longitude,
    country: first.country,
  };
}

interface ForecastResponse {
  current?: { temperature_2m?: number };
}

export function unitSymbol(unit: Unit): string {
  return unit === "fahrenheit" ? "°F" : "°C";
}

export async function getWeather(city: City, unit: Unit): Promise<number> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}` +
    `&longitude=${city.longitude}&current=temperature_2m` +
    (unit === "fahrenheit" ? "&temperature_unit=fahrenheit" : "");
  const res = await fetch(url);
  if (!res.ok) throw new Error(`El servicio de clima respondió ${res.status}`);
  const data: unknown = await res.json();
  const temperature = (data as ForecastResponse).current?.temperature_2m;
  if (temperature === undefined) throw new Error("La respuesta no incluye la temperatura");
  return Math.round(temperature);
}