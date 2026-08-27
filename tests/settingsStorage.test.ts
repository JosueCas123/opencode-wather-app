import { test, expect } from "bun:test";
import { setUnit } from "../src/storage/settingsStorage.ts";
import type { State } from "../src/types/State.ts";

function baseState(): State {
  return { defaultCity: null, cities: [], unit: "celsius" };
}

test("setUnit cambia la unidad", () => {
  const state = baseState();
  const next = setUnit(state, "fahrenheit");
  expect(next.unit).toBe("fahrenheit");
});

test("setUnit no muta el estado original", () => {
  const state = baseState();
  setUnit(state, "fahrenheit");
  expect(state.unit).toBe("celsius");
});
