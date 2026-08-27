import { expect, test } from "bun:test";
import type { State } from "../../src/types/State.ts";
import type { City } from "../../src/types/City.ts";

const madrid: City = { name: "Madrid", latitude: 40.42, longitude: -3.7 };

test("State admite ciudades y default", () => {
  const state = {
    defaultCity: madrid,
    cities: [madrid],
    unit: "celsius",
  } satisfies State;
  expect(state.cities).toHaveLength(1);
  expect(state.unit).toBe("celsius");
});

test("State admite estado vacío con default null", () => {
  const state = { defaultCity: null, cities: [], unit: "fahrenheit" } satisfies State;
  expect(state.defaultCity).toBeNull();
  expect(state.unit).toBe("fahrenheit");
});