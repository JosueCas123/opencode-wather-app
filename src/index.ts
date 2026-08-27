import { ask, confirm, closePrompt, toggleAsk } from "./prompt.ts";
import { loadState, saveState } from "./store.ts";
import { geocode, getWeather, unitSymbol } from "./api.ts";
import { cyan, green, red, yellow } from "./colors.ts";
import type { City, State } from "./types.ts";

function banner(): string {
  return cyan(
    `════════════════════════════════════════\n         WEATHER CLI\n════════════════════════════════════════`,
  );
}

function menuText(state: State): string {
  return [
    banner(),
    cyan(`  1. Clima de ciudad default`),
    cyan(`  2. Clima de todas las ciudades (${state.cities.length})`),
    cyan(`  3. Buscar y agregar ciudad`),
    cyan(`  4. Eliminar ciudad`),
    cyan(`  5. Establecer ciudad default`),
    cyan(`  8. Ajustes (${unitSymbol(state.unit)})`),
    cyan(`  9. Salir`),
    cyan(`════════════════════════════════════════`),
  ].join("\n");
}

async function pickCity(state: State, action: string): Promise<City | null> {
  if (state.cities.length === 0) {
    console.log(red("No hay ciudades guardadas. Agregá una primero (opción 3).\n"));
    return null;
  }
  console.log(`\n${action}:`);
  state.cities.forEach((city, i) => {
    console.log(`  ${i + 1}. ${city.name}${city.country ? ` (${city.country})` : ""}`);
  });
  const raw = await ask(`\nElegí un número (1-${state.cities.length}, 0 para cancelar): `);
  const index = Number.parseInt(raw, 10) - 1;
  if (raw === "0") return null;
  const selected = state.cities[index];
  if (!selected) {
    console.log(red("Opción inválida.\n"));
    return null;
  }
  return selected;
}

async function showWeather(city: City, unit: State["unit"]): Promise<void> {
  try {
    const temp = await getWeather(city, unit);
    const country = city.country ? `, ${city.country}` : "";
    console.log(
      `  Clima en ${city.name}${country}: ${yellow(`${temp} ${unitSymbol(unit)}`)}\n`,
    );
  } catch (error) {
    console.log(
      red(`  Error al consultar ${city.name}: ${(error as Error).message}\n`),
    );
  }
}

async function addCity(state: State): Promise<void> {
  const name = await ask("Nombre de la ciudad: ");
  if (name === "") {
    console.log(red("Nombre vacío.\n"));
    return;
  }
  try {
    const found = await geocode(name);
    if (!found) {
      console.log(red(`No se encontró "${name}".\n`));
      return;
    }
    const already = state.cities.some(
      (city) => city.name.toLowerCase() === found.name.toLowerCase(),
    );
    if (already) {
      console.log(red(`${found.name} ya está en la lista.\n`));
      return;
    }
    console.log(
      green(`Encontrada: ${found.name}${found.country ? ` (${found.country})` : ""}`),
    );
    if (await confirm("¿Agregar esta ciudad?")) {
      state.cities.push(found);
      if (!state.defaultCity) state.defaultCity = found;
      console.log(green(`${found.name} agregada.\n`));
    } else {
      console.log(yellow("Cancelado.\n"));
    }
  } catch (error) {
    console.log(red(`Error al buscar: ${(error as Error).message}\n`));
  }
}

async function removeCity(state: State): Promise<void> {
  const city = await pickCity(state, "Eliminar ciudad");
  if (!city) return;
  if (await confirm(`¿Eliminar ${city.name}?`)) {
    state.cities = state.cities.filter((c) => c.name !== city.name);
    if (state.defaultCity?.name === city.name) state.defaultCity = null;
    console.log(green(`${city.name} eliminada.\n`));
  } else {
    console.log(yellow("Cancelado.\n"));
  }
}

async function setDefault(state: State): Promise<void> {
  const city = await pickCity(state, "Establecer ciudad default");
  if (!city) return;
  state.defaultCity = city;
  console.log(green(`Ciudad default: ${city.name}.\n`));
}

async function toggleUnit(state: State): Promise<void> {
  const unit = await toggleAsk(
    `Unidad actual: ${unitSymbol(state.unit)}. ¿Cambiar a cuál?`,
    ["°C", "°F"],
  );
  state.unit = unit === "°F" ? "fahrenheit" : "celsius";
  console.log(green(`Unidad: ${unitSymbol(state.unit)}.\n`));
}

async function main(): Promise<void> {
  const state = await loadState();
  let running = true;
  while (running) {
    console.log(menuText(state));
    const raw = await ask(cyan("  Selecciona una opción: "));
    switch (raw) {
      case "1": {
        if (!state.defaultCity) {
          console.log(red("No hay ciudad default. Establecela (opción 5).\n"));
        } else {
          await showWeather(state.defaultCity, state.unit);
        }
        break;
      }
      case "2": {
        if (state.cities.length === 0) {
          console.log(red("No hay ciudades guardadas. Agregá una primero (opción 3).\n"));
        } else {
          for (const city of state.cities) {
            await showWeather(city, state.unit);
          }
        }
        break;
      }
      case "3":
        await addCity(state);
        break;
      case "4":
        await removeCity(state);
        break;
      case "5":
        await setDefault(state);
        break;
      case "8":
        await toggleUnit(state);
        break;
      case "9":
        running = false;
        break;
      default:
        console.log(red("Opción inválida.\n"));
        break;
    }
    await saveState(state);
  }
  closePrompt();
  console.log(cyan("¡Hasta luego!"));
  process.exit(0);
}

process.on("SIGINT", () => {
  closePrompt();
  process.exit(0);
});

main().catch((error) => {
  console.error(red(`Error inesperado: ${(error as Error).message}`));
  process.exit(1);
});