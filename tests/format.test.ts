import { test, expect } from "bun:test";
import { formatCity, unitSymbol } from "../src/utils/format.ts";

test("unitSymbol devuelve °C para celsius", () => {
  expect(unitSymbol("celsius")).toBe("°C");
});

test("unitSymbol devuelve °F para fahrenheit", () => {
  expect(unitSymbol("fahrenheit")).toBe("°F");
});

test("formatCity incluye el país cuando está presente", () => {
  expect(formatCity({ name: "Ottawa", latitude: 45.4, longitude: -75.7, country: "Canadá" })).toBe(
    "Ottawa (Canadá)",
  );
});

test("formatCity omite el país cuando no existe", () => {
  expect(formatCity({ name: "Ottawa", latitude: 45.4, longitude: -75.7 })).toBe("Ottawa");
});
