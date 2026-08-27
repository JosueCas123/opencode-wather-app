import type { City } from "../types/City.ts";
import type { Unit } from "../types/Weather.ts";

export function unitSymbol(unit: Unit): string {
  return unit === "fahrenheit" ? "°F" : "°C";
}

export function formatCity(city: City): string {
  return city.country ? `${city.name} (${city.country})` : city.name;
}