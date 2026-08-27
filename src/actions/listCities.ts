import type { State } from "../types/State.ts";
import { formatCity } from "../utils/format.ts";

export function listCities(state: State): string {
  return state.cities
    .map((city, index) => `  ${index + 1}. ${formatCity(city)}`)
    .join("\n");
}