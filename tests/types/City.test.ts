import { expect, test } from "bun:test";
import type { City } from "../../src/types/City.ts";

test("City acepta una ciudad completa con país", () => {
  const city: City = {
    name: "Madrid",
    latitude: 40.42,
    longitude: -3.7,
    country: "España",
  } satisfies City;
  expect(city.latitude).toBe(40.42);
  expect(city.country).toBe("España");
});

test("Country es opcional en City", () => {
  const city: City = {
    name: "París",
    latitude: 48.86,
    longitude: 2.35,
  } satisfies City;
  expect(city.country).toBeUndefined();
});