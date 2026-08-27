import { expect, test } from "bun:test";
import { setUnit } from "../../src/storage/settingsStorage.ts";
import type { City } from "../../src/types/City.ts";
import type { State } from "../../src/types/State.ts";

const madrid: City = { name: "Madrid", latitude: 40.42, longitude: -3.7 };

const state: State = {
  defaultCity: madrid,
  cities: [madrid],
  unit: "celsius",
};

test("setUnit cambia a fahrenheit sin mutar el estado original", () => {
  const next = setUnit(state, "fahrenheit");
  expect(next.unit).toBe("fahrenheit");
  expect(state.unit).toBe("celsius");
  expect(next.cities).toEqual([madrid]);
  expect(next.defaultCity).toEqual(madrid);
});

test("setUnit cambia a celsius", () => {
  const base: State = { ...state, unit: "fahrenheit" };
  expect(setUnit(base, "celsius").unit).toBe("celsius");
});