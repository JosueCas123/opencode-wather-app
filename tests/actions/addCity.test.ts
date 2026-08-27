import { beforeEach, expect, mock, test } from "bun:test";
import type { City } from "../../src/types/City.ts";
import type { State } from "../../src/types/State.ts";

const askMock = mock((question: string) => "");
const confirmMock = mock((question: string) => true);
const geocodeMock = mock((name: string): City | null => null);
const printErrorMock = mock((text: string) => {});
const printSuccessMock = mock((text: string) => {});
const printWarningMock = mock((text: string) => {});

mock.module("../../src/presentation/input.ts", () => ({
  ask: askMock,
  confirm: confirmMock,
}));

mock.module("../../src/api/geocoding.ts", () => ({
  geocode: geocodeMock,
}));

mock.module("../../src/presentation/output.ts", () => ({
  printError: printErrorMock,
  printSuccess: printSuccessMock,
  printWarning: printWarningMock,
}));

const { addCity } = await import("../../src/actions/addCity.ts");

const madrid: City = {
  name: "Madrid",
  latitude: 40.42,
  longitude: -3.7,
  country: "España",
};

const emptyState: State = { defaultCity: null, cities: [], unit: "celsius" };

beforeEach(() => {
  askMock.mockReset();
  confirmMock.mockReset();
  geocodeMock.mockReset();
  printErrorMock.mockReset();
  printSuccessMock.mockReset();
  printWarningMock.mockReset();
});

test("no agrega nada y avisa si el nombre está vacío", async () => {
  askMock.mockReturnValue("");
  const next = await addCity(emptyState);
  expect(next).toBe(emptyState);
  expect(printErrorMock).toHaveBeenCalledWith("Nombre vacío.");
});

test("avisa si la ciudad no se encuentra", async () => {
  askMock.mockReturnValue("Atlantis");
  geocodeMock.mockReturnValue(null);
  const next = await addCity(emptyState);
  expect(next).toBe(emptyState);
  expect(printErrorMock).toHaveBeenCalledWith('No se encontró "Atlantis".');
});

test("avisa si la ciudad ya está en la lista", async () => {
  askMock.mockReturnValue("madrid");
  geocodeMock.mockReturnValue(madrid);
  const state: State = { defaultCity: madrid, cities: [madrid], unit: "celsius" };
  const next = await addCity(state);
  expect(next).toBe(state);
  expect(printErrorMock).toHaveBeenCalledWith("Madrid ya está en la lista.");
});

test("agrega la ciudad cuando se confirma", async () => {
  askMock.mockReturnValue("Madrid");
  geocodeMock.mockReturnValue(madrid);
  confirmMock.mockReturnValue(true);
  const next = await addCity(emptyState);
  expect(next.cities).toEqual([madrid]);
  expect(next.defaultCity).toEqual(madrid);
  expect(confirmMock).toHaveBeenCalled();
  expect(printSuccessMock).toHaveBeenCalledWith("Madrid agregada.");
});

test("no agrega la ciudad si no se confirma", async () => {
  askMock.mockReturnValue("Madrid");
  geocodeMock.mockReturnValue(madrid);
  confirmMock.mockReturnValue(false);
  const next = await addCity(emptyState);
  expect(next).toBe(emptyState);
  expect(printWarningMock).toHaveBeenCalledWith("Cancelado.");
});

test("maneja errores de geocodificación", async () => {
  askMock.mockReturnValue("Madrid");
  geocodeMock.mockImplementation(() => {
    throw new Error("network");
  });
  const next = await addCity(emptyState);
  expect(next).toBe(emptyState);
  expect(printErrorMock).toHaveBeenCalledWith("Error al buscar: network");
});