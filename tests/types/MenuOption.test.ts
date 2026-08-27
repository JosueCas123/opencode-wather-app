import { expect, test } from "bun:test";
import type { MenuOption } from "../../src/types/MenuOption.ts";
import type { State } from "../../src/types/State.ts";

const state: State = { defaultCity: null, cities: [], unit: "celsius" };

test("MenuOption agrupa key, label y run", () => {
  const option: MenuOption = {
    key: "3",
    label: () => "  3. Buscar y agregar ciudad",
    run: async (current: State) => current,
  };

  expect(option.key).toBe("3");
  expect(option.label(state)).toContain("Buscar");
  void option.run;
});

test("label recibe el estado", () => {
  const option: MenuOption = {
    key: "2",
    label: (current: State) => `Ciudades: ${current.cities.length}`,
    run: async (current: State) => current,
  };

  expect(option.label(state)).toBe("Ciudades: 0");
});