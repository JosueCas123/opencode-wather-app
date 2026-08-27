import type { City } from "../types/City.ts";
import type { State } from "../types/State.ts";
import type { Unit } from "../types/Weather.ts";
import { getWeather } from "../api/weather.ts";
import { printError, printWeather } from "../presentation/output.ts";

async function showWeather(city: City, unit: Unit): Promise<void> {
  try {
    const temperature = await getWeather(city, unit);
    printWeather(city, temperature, unit);
  } catch (error) {
    printError(`  Error al consultar ${city.name}: ${(error as Error).message}`);
  }
}

export async function getWeatherDefault(state: State): Promise<State> {
  if (!state.defaultCity) {
    printError("No hay ciudad default. Establecela (opción 5).");
    return state;
  }
  await showWeather(state.defaultCity, state.unit);
  return state;
}

export async function getWeatherAll(state: State): Promise<State> {
  if (state.cities.length === 0) {
    printError("No hay ciudades guardadas. Agregá una primero (opción 3).");
    return state;
  }
  for (const city of state.cities) {
    await showWeather(city, state.unit);
  }
  return state;
}