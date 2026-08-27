import { beforeEach, expect, mock, test } from "bun:test";
import type { State } from "../../src/types/State.ts";

const toggleAskMock = mock((question: string, options: [string, string]) => "°C");
const printSuccessMock = mock((text: string) => {});

mock.module("../../src/presentation/input.ts", () => ({
  toggleAsk: toggleAskMock,
}));

mock.module("../../src/presentation/output.ts", () => ({
  printSuccess: printSuccessMock,
}));

const { toggleUnit } = await import("../../src/actions/toggleUnit.ts");

const state: State = { defaultCity: null, cities: [], unit: "celsius" };

beforeEach(() => {
  toggleAskMock.mockReset();
  printSuccessMock.mockReset();
});

test("cambia a fahrenheit cuando se elige la segunda opción", async () => {
  toggleAskMock.mockReturnValue("°F");
  const next = await toggleUnit(state);
  expect(next.unit).toBe("fahrenheit");
  expect(next).not.toBe(state);
  expect(printSuccessMock).toHaveBeenCalledWith("Unidad: °F.");
});

test("mantiene celsius cuando se elige la primera opción", async () => {
  toggleAskMock.mockReturnValue("°C");
  const next = await toggleUnit(state);
  expect(next.unit).toBe("celsius");
  expect(printSuccessMock).toHaveBeenCalledWith("Unidad: °C.");
});