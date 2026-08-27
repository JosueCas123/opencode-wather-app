import { afterEach, test, expect, mock } from "bun:test";
import { getWeather } from "../../src/api/weather.ts";
import type { City } from "../../src/types/City.ts";

const city: City = { name: "Madrid", latitude: 40.4, longitude: -3.7 };

function jsonResponse(body: unknown, ok = true) {
  return {
    ok,
    status: ok ? 200 : 500,
    json: async () => body,
  } as Response;
}

afterEach(() => {
  mock.restore();
});

test("getWeather consulta sin temperatura_unit en celsius", async () => {
  const urlMock = mock((_url: string) => jsonResponse({ current: { temperature_2m: 21.6 } }));
  // @ts-expect-error sobreescribimos el fetch global para el test
  globalThis.fetch = urlMock;

  const temp = await getWeather(city, "celsius");
  const url = urlMock.mock.calls[0]![0];
  expect(url).toContain("latitude=40.4");
  expect(url).toContain("longitude=-3.7");
  expect(url).not.toContain("temperature_unit");
  expect(temp).toBe(22);
});

test("getWeather incluye temperature_unit=fahrenheit en fahrenheit", async () => {
  const urlMock = mock((_url: string) => jsonResponse({ current: { temperature_2m: 70.8 } }));
  // @ts-expect-error
  globalThis.fetch = urlMock;

  const temp = await getWeather(city, "fahrenheit");
  const url = urlMock.mock.calls[0]![0];
  expect(url).toContain("temperature_unit=fahrenheit");
  expect(temp).toBe(71);
});

test("getWeather redondea la temperatura", async () => {
  // @ts-expect-error
  globalThis.fetch = mock(() => jsonResponse({ current: { temperature_2m: 10.4 } }));
  expect(await getWeather(city, "celsius")).toBe(10);
});

test("getWeather lanza error si la respuesta no es ok", async () => {
  // @ts-expect-error
  globalThis.fetch = mock(() => jsonResponse({}, false));
  expect(getWeather(city, "celsius")).rejects.toThrow("respondió 500");
});

test("getWeather lanza error si falta la temperatura", async () => {
  // @ts-expect-error
  globalThis.fetch = mock(() => jsonResponse({ current: {} }));
  expect(getWeather(city, "celsius")).rejects.toThrow("no incluye la temperatura");
});
