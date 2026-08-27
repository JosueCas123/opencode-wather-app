import type { State } from "../types/State.ts";
import { confirm, pickCity } from "../presentation/input.ts";
import { printSuccess, printWarning } from "../presentation/output.ts";
import { removeCityFromState } from "../storage/citiesStorage.ts";

export async function removeCity(state: State): Promise<State> {
  const city = await pickCity(state, "Eliminar ciudad");
  if (!city) return state;
  if (await confirm(`¿Eliminar ${city.name}?`)) {
    const next = removeCityFromState(state, city.name);
    printSuccess(`${city.name} eliminada.`);
    return next;
  }
  printWarning("Cancelado.");
  return state;
}