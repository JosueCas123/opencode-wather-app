import { beforeEach, expect, mock, test } from "bun:test";
import type { City } from "../../src/types/City.ts";
import type { State } from "../../src/types/State.ts";

const pickCityMock = mock((state: State, action: string): City | null => null);
const printSuccessMock = mock((text: string) => {});

mock.module("../../src/presentation/input.ts", () => ({
  pickCity: pickCityMock,
}));

mock.module("../../src/presentation/output.ts", () => ({
  printSuccess: printSuccessMock,
}));

const { setDefaultCity } = await import("../../src/actions/setDefaultCity.ts");

const madrid: City = { name: "Madrid", latitude: 40.42, longitude: -3.7 };

const state: State = { defaultCity: null, cities: [madrid], unit: "celsius" };

beforeEach(() => {
  pickCityMock.mockReset();
  printSuccessMock.mockReset();
});

test("no cambia el default si se cancela", async () => {
  pickCityMock.mockReturnValue(null);
  const next = await setDefaultCity(state);
  expect(next).toBe(state);
  expect(printSuccessMock).not.toHaveBeenCalled();
});

test("establece la ciudad seleccionada como default", async () => {
  pickCityMock.mockReturnValue(madrid);
  const next = await setDefaultCity(state);
  expect(next.defaultCity).toEqual(madrid);
  expect(next.cities).toEqual([madrid]);
  expect(printSuccessMock).toHaveBeenCalledWith("Ciudad default: Madrid.");
});