import type { City } from "../types/City.ts";
import type { ForecastResponse, Unit } from "../types/Weather.ts";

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