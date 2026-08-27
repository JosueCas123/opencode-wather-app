import { expect, test } from "bun:test";
import { listCities } from "../../src/actions/listCities.ts";
import type { City } from "../../src/types/City.ts";
import type { State } from "../../src/types/State.ts";

function stateWithCities(cities: City[]): State {
  return { defaultCity: cities[0] ?? null, cities, unit: "celsius" };
}

test("devuelve cadena vacía cuando no hay ciudades", () => {
  expect(listCities(stateWithCities([]))).toBe("");
});

test("lista las ciudades numeradas y con país", () => {
  const state = stateWithCities([
    { name: "Madrid", latitude: 40.42, longitude: -3.7, country: "España" },
    { name: "París", latitude: 48.86, longitude: 2.35 },
  ]);
  expect(listCities(state)).toBe(
    "  1. Madrid (España)\n  2. París",
  );
});

test("no muta el estado", () => {
  const state = stateWithCities([
    { name: "Madrid", latitude: 40.42, longitude: -3.7 },
  ]);
  const before = JSON.stringify(state);
  listCities(state);
  expect(JSON.stringify(state)).toBe(before);
});