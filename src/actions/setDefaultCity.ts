import type { State } from "../types/State.ts";
import { pickCity } from "../presentation/input.ts";
import { printSuccess } from "../presentation/output.ts";
import { setDefaultInState } from "../storage/citiesStorage.ts";

export async function setDefaultCity(state: State): Promise<State> {
  const city = await pickCity(state, "Establecer ciudad default");
  if (!city) return state;
  printSuccess(`Ciudad default: ${city.name}.`);
  return setDefaultInState(state, city);
}