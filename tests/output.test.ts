import { test, expect } from "bun:test";
import { banner, weatherMessage } from "../src/presentation/output.ts";
import { setColorEnabled } from "../src/utils/colors.ts";
import type { City } from "../src/types/City.ts";

setColorEnabled(false);

test("banner contiene WEATHER CLI", () => {
  expect(banner()).toContain("WEATHER CLI");
});

test("weatherMessage incluye ciudad, país y temperatura", () => {
  const city: City = { name: "Buenos Aires", latitude: -34.6, longitude: -58.4, country: "Argentina" };
  expect(weatherMessage(city, 22, "celsius")).toContain("Buenos Aires");
  expect(weatherMessage(city, 22, "celsius")).toContain("Argentina");
  expect(weatherMessage(city, 22, "celsius")).toContain("22 °C");
});

test("weatherMessage omite el país si la ciudad no lo tiene", () => {
  const city: City = { name: "Roma", latitude: 41.9, longitude: 12.5 };
  expect(weatherMessage(city, 15, "celsius")).toBe("  Clima en Roma: 15 °C");
});
