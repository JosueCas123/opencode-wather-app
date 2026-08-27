import { test, expect } from "bun:test";
import { cyan, green, red, setColorEnabled, yellow } from "../src/utils/colors.ts";

test("con colores habilitados usa códigos ANSI", () => {
  setColorEnabled(true);
  expect(cyan("x")).toBe("\x1b[36mx\x1b[0m");
  expect(yellow("x")).toBe("\x1b[33mx\x1b[0m");
  expect(green("x")).toBe("\x1b[32mx\x1b[0m");
  expect(red("x")).toBe("\x1b[31mx\x1b[0m");
});

test("con colores deshabilitados devuelve el texto plano", () => {
  setColorEnabled(false);
  expect(cyan("x")).toBe("x");
  expect(yellow("x")).toBe("x");
  expect(green("x")).toBe("x");
  expect(red("x")).toBe("x");
});
