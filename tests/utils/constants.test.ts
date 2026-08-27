import { expect, test } from "bun:test";
import { BANNER, CLI_NAME, DEFAULT_UNIT, EXIT_KEY, MENU_BORDER, UNIT_OPTIONS } from "../../src/utils/constants.ts";

test("CLI_NAME es WEATHER CLI", () => {
  expect(CLI_NAME).toBe("WEATHER CLI");
});

test("MENU_BORDER es la línea de separación", () => {
  expect(MENU_BORDER).toBe("════════════════════════════════════════");
});

test("BANNER combina borde y nombre", () => {
  expect(BANNER).toContain(MENU_BORDER);
  expect(BANNER).toContain(CLI_NAME);
  expect(BANNER.split("\n")).toHaveLength(3);
});

test("UNIT_OPTIONS ofrece celsius y fahrenheit", () => {
  expect(UNIT_OPTIONS).toEqual(["°C", "°F"]);
});

test("DEFAULT_UNIT es celsius", () => {
  expect(DEFAULT_UNIT).toBe("celsius");
});

test("EXIT_KEY es 9", () => {
  expect(EXIT_KEY).toBe("9");
});