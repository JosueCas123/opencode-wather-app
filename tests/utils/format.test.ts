import { expect, test } from "bun:test";
import { formatCity, unitSymbol } from "../../src/utils/format.ts";

test("unitSymbol devuelve °C para celsius", () => {
  expect(unitSymbol("celsius")).toBe("°C");
});

test("unitSymbol devuelve °F para fahrenheit", () => {
  expect(unitSymbol("fahrenheit")).toBe("°F");
});

test("formatCity incluye el país entre paréntesis", () => {
  expect(
    formatCity({ name: "Madrid", latitude: 40.42, longitude: -3.7, country: "España" }),
  ).toBe("Madrid (España)");
});

test("formatCity omite el país cuando no existe", () => {
  expect(
    formatCity({ name: "París", latitude: 48.86, longitude: 2.35 }),
  ).toBe("París");
});