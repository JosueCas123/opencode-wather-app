import type { MenuOption } from "../types/MenuOption.ts";
import type { State } from "../types/State.ts";
import { addCity } from "../actions/addCity.ts";
import { getWeatherAll, getWeatherDefault } from "../actions/getWeather.ts";
import { removeCity } from "../actions/removeCity.ts";
import { setDefaultCity } from "../actions/setDefaultCity.ts";
import { toggleUnit } from "../actions/toggleUnit.ts";
import { unitSymbol } from "../utils/format.ts";
import { cyan } from "../utils/colors.ts";
import { EXIT_KEY } from "../utils/constants.ts";
import { banner, menuFooter } from "./output.ts";

export const MENU_OPTIONS: MenuOption[] = [
  {
    key: "1",
    label: () => "  1. Clima de ciudad default",
    run: getWeatherDefault,
  },
  {
    key: "2",
    label: (state) => `  2. Clima de todas las ciudades (${state.cities.length})`,
    run: getWeatherAll,
  },
  {
    key: "3",
    label: () => "  3. Buscar y agregar ciudad",
    run: addCity,
  },
  {
    key: "4",
    label: () => "  4. Eliminar ciudad",
    run: removeCity,
  },
  {
    key: "5",
    label: () => "  5. Establecer ciudad default",
    run: setDefaultCity,
  },
  {
    key: "8",
    label: (state) => `  8. Ajustes (${unitSymbol(state.unit)})`,
    run: toggleUnit,
  },
  {
    key: EXIT_KEY,
    label: () => "  9. Salir",
    run: async (state) => state,
  },
];

export function renderMenu(state: State): string {
  const lines = [
    banner(),
    ...MENU_OPTIONS.map((option) => cyan(option.label(state))),
    menuFooter(),
  ];
  return lines.join("\n");
}