export type Unit = "celsius" | "fahrenheit";

export interface GeocodingResult {
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
}

export interface ForecastResponse {
  current?: { temperature_2m?: number };
}