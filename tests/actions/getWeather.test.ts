import { beforeEach, expect, mock, test } from "bun:test";
import type { City } from "../../src/types/City.ts";
import type { State } from "../../src/types/State.ts";
import type { Unit } from "../../src/types/Weather.ts";

const getWeatherMock = mock((city: City, unit: Unit) => 20);
const printErrorMock = mock((text: string) => {});
const printWeatherMock = mock((city: City, temperature: number, unit: Unit) => {});

mock.module("../../src/api/weather.ts", () => ({
  getWeather: getWeatherMock,
}));

mock.module("../../src/presentation/output.ts", () => ({
  printError: printErrorMock,
  printWeather: printWeatherMock,
}));

const { getWeatherAll, getWeatherDefault } = await import(
  "../../src/actions/getWeather.ts"
);

const madrid: City = { name: "Madrid", latitude: 40.42, longitude: -3.7 };
const barcelona: City = { name: "Barcelona", latitude: 41.39, longitude: 2.17 };

function stateWithCities(cities: City[]): State {
  return { defaultCity: cities[0] ?? null, cities, unit: "celsius" };
}

beforeEach(() => {
  getWeatherMock.mockReset();
  printErrorMock.mockReset();
  printWeatherMock.mockReset();
});

test("clima default avisa si no hay ciudad default", async () => {
  const state: State = { defaultCity: null, cities: [], unit: "celsius" };
  const next = await getWeatherDefault(state);
  expect(next).toBe(state);
  expect(printErrorMock).toHaveBeenCalledWith(
    "No hay ciudad default. Establecela (opción 5).",
  );
});

test("clima default consulta y muestra la ciudad default", async () => {
  const state = stateWithCities([madrid]);
  getWeatherMock.mockReturnValue(20);
  const next = await getWeatherDefault(state);
  expect(next).toBe(state);
  expect(getWeatherMock).toHaveBeenCalledWith(madrid, "celsius");
  expect(printWeatherMock).toHaveBeenCalledWith(madrid, 20, "celsius");
});

test("clima default reenvía errores de la API", async () => {
  const state = stateWithCities([madrid]);
  getWeatherMock.mockImplementation(() => {
    throw new Error("timeout");
  });
  await getWeatherDefault(state);
  expect(printErrorMock).toHaveBeenCalledWith(
    "  Error al consultar Madrid: timeout",
  );
});

test("clima de todas avisa si no hay ciudades", async () => {
  const state: State = { defaultCity: null, cities: [], unit: "celsius" };
  const next = await getWeatherAll(state);
  expect(next).toBe(state);
  expect(printErrorMock).toHaveBeenCalledWith(
    "No hay ciudades guardadas. Agregá una primero (opción 3).",
  );
});

test("clima de todas consulta cada ciudad guardada", async () => {
  const state = stateWithCities([madrid, barcelona]);
  getWeatherMock.mockReturnValue(24);
  await getWeatherAll(state);
  expect(getWeatherMock).toHaveBeenCalledTimes(2);
  expect(getWeatherMock).toHaveBeenCalledWith(madrid, "celsius");
  expect(getWeatherMock).toHaveBeenCalledWith(barcelona, "celsius");
  expect(printWeatherMock).toHaveBeenCalledTimes(2);
});