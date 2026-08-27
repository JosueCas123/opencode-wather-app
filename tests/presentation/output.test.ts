import { afterEach, beforeEach, expect, mock, test } from "bun:test";
import {
  banner,
  menuFooter,
  printError,
  weatherMessage,
} from "../../src/presentation/output.ts";
import { setColorEnabled } from "../../src/utils/colors.ts";
import { BANNER, MENU_BORDER } from "../../src/utils/constants.ts";

const logMock = mock((...args: unknown[]) => {});
const originalLog = console.log;

beforeEach(() => {
  setColorEnabled(false);
});

afterEach(() => {
  console.log = originalLog;
});

test("banner retorna el banner de la app", () => {
  expect(banner()).toBe(BANNER);
});

test("menuFooter retorna el borde del menú", () => {
  expect(menuFooter()).toBe(MENU_BORDER);
});

test("weatherMessage incluye país y unidad en celsius", () => {
  const message = weatherMessage(
    { name: "Madrid", latitude: 40.42, longitude: -3.7, country: "España" },
    21,
    "celsius",
  );
  expect(message).toBe("  Clima en Madrid, España: 21 °C");
});

test("weatherMessage omite el país cuando no existe y usa fahrenheit", () => {
  const message = weatherMessage(
    { name: "París", latitude: 48.86, longitude: 2.35 },
    70,
    "fahrenheit",
  );
  expect(message).toBe("  Clima en París: 70 °F");
});

test("printError pinta en rojo con salto de línea extra", () => {
  console.log = logMock as typeof console.log;
  setColorEnabled(true);
  printError("boom");
  expect(logMock).toHaveBeenCalledWith("\x1b[31mboom\n\x1b[0m");
});