import type { State } from "../types/State.ts";
import { geocode } from "../api/geocoding.ts";
import { ask, confirm } from "../presentation/input.ts";
import { printError, printSuccess, printWarning } from "../presentation/output.ts";
import { addCityToState } from "../storage/citiesStorage.ts";
import { formatCity } from "../utils/format.ts";

export async function addCity(state: State): Promise<State> {
  const name = await ask("Nombre de la ciudad: ");
  if (name === "") {
    printError("Nombre vacío.");
    return state;
  }
  try {
    const found = await geocode(name);
    if (!found) {
      printError(`No se encontró "${name}".`);
      return state;
    }
    const already = state.cities.some(
      (city) => city.name.toLowerCase() === found.name.toLowerCase(),
    );
    if (already) {
      printError(`${found.name} ya está en la lista.`);
      return state;
    }
    printSuccess(`Encontrada: ${formatCity(found)}`);
    if (await confirm("¿Agregar esta ciudad?")) {
      const next = addCityToState(state, found);
      printSuccess(`${found.name} agregada.`);
      return next;
    }
    printWarning("Cancelado.");
    return state;
  } catch (error) {
    printError(`Error al buscar: ${(error as Error).message}`);
    return state;
  }
}