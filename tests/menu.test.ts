import { test, expect } from "bun:test";
import { MENU_OPTIONS, renderMenu } from "../src/presentation/menu.ts";
import { listCities } from "../src/actions/listCities.ts";
import { setColorEnabled } from "../src/utils/colors.ts";
import type { State } from "../src/types/State.ts";
import type { City } from "../src/types/City.ts";

setColorEnabled(false);

function stateWithCities(cities: City[]): State {
  return { defaultCity: cities[0] ?? null, cities, unit: "celsius" };
}

test("MENU_OPTIONS expone las 7 opciones con sus claves", () => {
  expect(MENU_OPTIONS.map((option) => option.key)).toEqual([
    "1",
    "2",
    "3",
    "4",
    "5",
    "8",
    "9",
  ]);
});

test("renderMenu incluye banner, todas las etiquetas y el footer", () => {
  const state: State = { defaultCity: null, cities: [], unit: "celsius" };
  const menu = renderMenu(state);
  expect(menu).toContain("WEATHER CLI");
  expect(menu).toContain("Clima de ciudad default");
  expect(menu).toContain("Clima de todas las ciudades (0)");
  expect(menu).toContain("Buscar y agregar ciudad");
  expect(menu).toContain("Eliminar ciudad");
  expect(menu).toContain("Establecer ciudad default");
  expect(menu).toContain("Ajustes (°C)");
  expect(menu).toContain("Salir");
});

test("renderMenu refleja el contador de ciudades y la unidad", () => {
  const cities: City[] = [
    { name: "Madrid", latitude: 40.4, longitude: -3.7 },
    { name: "París", latitude: 48.85, longitude: 2.35 },
  ];
  const state: State = { defaultCity: cities[0] ?? null, cities, unit: "fahrenheit" };
  const menu = renderMenu(state);
  expect(menu).toContain("Clima de todas las ciudades (2)");
  expect(menu).toContain("Ajustes (°F)");
});

test("listCities numera y formatea las ciudades", () => {
  const cities: City[] = [
    { name: "Madrid", latitude: 40.4, longitude: -3.7, country: "España" },
    { name: "París", latitude: 48.85, longitude: 2.35 },
  ];
  expect(listCities(stateWithCities(cities))).toBe(
    "  1. Madrid (España)\n  2. París",
  );
});

test("listCities devuelve string vacío sin ciudades", () => {
  expect(listCities(stateWithCities([]))).toBe("");
});
