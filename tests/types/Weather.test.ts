import { expect, test } from "bun:test";
import type { ForecastResponse, GeocodingResult, Unit } from "../../src/types/Weather.ts";

test("Unit solo admite celsius o fahrenheit", () => {
  const celsius: Unit = "celsius";
  const fahrenheit: Unit = "fahrenheit";
  expect([celsius, fahrenheit]).toEqual(["celsius", "fahrenheit"]);
});

test("GeocodingResult sigue la forma de city", () => {
  const result = {
    name: "Madrid",
    latitude: 40.42,
    longitude: -3.7,
    country: "España",
  } satisfies GeocodingResult;
  expect(result.country).toBe("España");
});

test("ForecastResponse admite temperatura actual", () => {
  const response = { current: { temperature_2m: 21.5 } } satisfies ForecastResponse;
  expect(response.current?.temperature_2m).toBe(21.5);
});