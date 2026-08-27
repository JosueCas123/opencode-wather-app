import { beforeEach, expect, mock, test } from "bun:test";
import type { City } from "../../src/types/City.ts";
import type { State } from "../../src/types/State.ts";

const pickCityMock = mock((state: State, action: string): City | null => null);
const confirmMock = mock((question: string) => true);
const printSuccessMock = mock((text: string) => {});
const printWarningMock = mock((text: string) => {});

mock.module("../../src/presentation/input.ts", () => ({
  pickCity: pickCityMock,
  confirm: confirmMock,
}));

mock.module("../../src/presentation/output.ts", () => ({
  printSuccess: printSuccessMock,
  printWarning: printWarningMock,
}));

const { removeCity } = await import("../../src/actions/removeCity.ts");

const madrid: City = { name: "Madrid", latitude: 40.42, longitude: -3.7 };

const state: State = { defaultCity: madrid, cities: [madrid], unit: "celsius" };

beforeEach(() => {
  pickCityMock.mockReset();
  confirmMock.mockReset();
  printSuccessMock.mockReset();
  printWarningMock.mockReset();
});

test("no hace nada si se cancela la selección de ciudad", async () => {
  pickCityMock.mockReturnValue(null);
  const next = await removeCity(state);
  expect(next).toBe(state);
  expect(confirmMock).not.toHaveBeenCalled();
});

test("no elimina si no se confirma", async () => {
  pickCityMock.mockReturnValue(madrid);
  confirmMock.mockReturnValue(false);
  const next = await removeCity(state);
  expect(next).toBe(state);
  expect(printWarningMock).toHaveBeenCalledWith("Cancelado.");
});

test("elimina la ciudad y limpia el default si era la misma", async () => {
  pickCityMock.mockReturnValue(madrid);
  confirmMock.mockReturnValue(true);
  const next = await removeCity(state);
  expect(next).toEqual({
    defaultCity: null,
    cities: [],
    unit: "celsius",
  });
  expect(printSuccessMock).toHaveBeenCalledWith("Madrid eliminada.");
  expect(state.cities).toHaveLength(1);
});