import { afterEach, expect, mock, test } from "bun:test";
import { getWeather } from "../../src/api/weather.ts";
import type { City } from "../../src/types/City.ts";

const calls: string[] = [];
let nextResponse: Response = jsonResponse({ current: { temperature_2m: 20 } });

const fetchMock = mock(async (input: string | URL) => {
  calls.push(String(input));
  return nextResponse;
});

globalThis.fetch = fetchMock as unknown as typeof fetch;

afterEach(() => {
  calls.length = 0;
  nextResponse = jsonResponse({ current: { temperature_2m: 20 } });
});

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

const madrid: City = { name: "Madrid", latitude: 40.42, longitude: -3.7 };

test("redondea la temperatura en celsius", async () => {
  nextResponse = jsonResponse({ current: { temperature_2m: 20.4 } });

  await expect(getWeather(madrid, "celsius")).resolves.toBe(20);
  expect(calls[0]).toContain("latitude=40.42");
  expect(calls[0]).toContain("longitude=-3.7");
  expect(calls[0]).not.toContain("temperature_unit");
});

test("agrega temperature_unit=fahrenheit cuando corresponde", async () => {
  nextResponse = jsonResponse({ current: { temperature_2m: 71.6 } });

  await expect(getWeather(madrid, "fahrenheit")).resolves.toBe(72);
  expect(calls[0]).toContain("temperature_unit=fahrenheit");
});

test("lanza error cuando el servicio responde mal", async () => {
  nextResponse = jsonResponse({}, 500);
  await expect(getWeather(madrid, "celsius")).rejects.toThrow(
    "El servicio de clima respondió 500",
  );
});

test("lanza error cuando falta la temperatura", async () => {
  nextResponse = jsonResponse({ current: {} });
  await expect(getWeather(madrid, "celsius")).rejects.toThrow(
    "La respuesta no incluye la temperatura",
  );
});