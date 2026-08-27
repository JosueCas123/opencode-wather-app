import { beforeEach, expect, mock, test } from "bun:test";
import { setColorEnabled } from "../../src/utils/colors.ts";
import { EXIT_KEY } from "../../src/utils/constants.ts";

mock.module("node:readline/promises", () => ({
  createInterface: () => ({
    question: async () => "",
    close: () => {},
  }),
}));

const { MENU_OPTIONS, renderMenu } = await import("../../src/presentation/menu.ts");

const state = {
  defaultCity: null,
  cities: [
    { name: "Madrid", latitude: 40.42, longitude: -3.7 },
    { name: "París", latitude: 48.86, longitude: 2.35 },
  ],
  unit: "celsius" as const,
};

beforeEach(() => {
  setColorEnabled(false);
});

test("el menú tiene las opciones esperadas", () => {
  const keys = MENU_OPTIONS.map((option) => option.key);
  expect(keys).toEqual(["1", "2", "3", "4", "5", "8", EXIT_KEY]);
});

test("las opciones muestran sus etiquetas", () => {
  expect(MENU_OPTIONS[0]?.label(state)).toBe("  1. Clima de ciudad default");
  expect(MENU_OPTIONS[1]?.label(state)).toBe("  2. Clima de todas las ciudades (2)");
  expect(MENU_OPTIONS[5]?.label(state)).toBe("  8. Ajustes (°C)");
});

test("la opción de salida devuelve el mismo estado", async () => {
  const exitOption = MENU_OPTIONS.find((option) => option.key === EXIT_KEY);
  expect(exitOption).toBeDefined();
  await expect(exitOption!.run(state)).resolves.toBe(state);
});

test("renderMenu arma banner, opciones y pie", () => {
  const menu = renderMenu(state);
  const labels = MENU_OPTIONS.map((option) => option.label(state));
  expect(menu).toContain("WEATHER CLI");
  for (const label of labels) {
    expect(menu).toContain(label);
  }
  expect(menu).toContain("════════════════════════════════════════");
});