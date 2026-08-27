import { expect, test } from "bun:test";
import { cyan, green, red, setColorEnabled, yellow } from "../../src/utils/colors.ts";

test("con colores habilitados envuelve con códigos ANSI", () => {
  setColorEnabled(true);
  expect(cyan("texto")).toBe("\x1b[36mtexto\x1b[0m");
  expect(yellow("texto")).toBe("\x1b[33mtexto\x1b[0m");
  expect(green("texto")).toBe("\x1b[32mtexto\x1b[0m");
  expect(red("texto")).toBe("\x1b[31mtexto\x1b[0m");
});

test("con colores deshabilitados devuelve el texto plano", () => {
  setColorEnabled(false);
  expect(cyan("texto")).toBe("texto");
  expect(yellow("texto")).toBe("texto");
  expect(green("texto")).toBe("texto");
  expect(red("texto")).toBe("texto");
});

test("setColorEnabled permite alternar el modo", () => {
  setColorEnabled(true);
  expect(cyan("x")).toContain("\x1b[36m");
  setColorEnabled(false);
  expect(cyan("x")).toBe("x");
});