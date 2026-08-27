import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { mkdirSync, rmSync } from "node:fs";
import { readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import type { City } from "../src/types/City.ts";
import type { State } from "../src/types/State.ts";
import { loadState, saveState, stateFile } from "../src/storage/citiesStorage.ts";

const madrid: City = { name: "Madrid", latitude: 40.4, longitude: -3.7, country: "España" };
const DEFAULT_STATE: State = { defaultCity: null, cities: [], unit: "celsius" };

let dir: string;

beforeEach(() => {
  dir = `${tmpdir()}\\weather-cli-test-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  mkdirSync(dir, { recursive: true });
});

afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

describe("loadState / saveState con directorio inyectado", () => {
  test("loadState devuelve estado default si no existe el archivo", async () => {
    expect(await loadState(dir)).toEqual(DEFAULT_STATE);
  });

  test("loadState lee un estado válido", async () => {
    writeFileSync(
      stateFile(dir),
      JSON.stringify({ defaultCity: madrid, cities: [madrid], unit: "fahrenheit" }),
      "utf8",
    );
    expect(await loadState(dir)).toEqual({
      defaultCity: madrid,
      cities: [madrid],
      unit: "fahrenheit",
    });
  });

  test("loadState devuelve default ante JSON corrupto", async () => {
    writeFileSync(stateFile(dir), "{ esto no es json", "utf8");
    expect(await loadState(dir)).toEqual(DEFAULT_STATE);
  });

  test("loadState devuelve default ante un estado inválido", async () => {
    writeFileSync(
      stateFile(dir),
      JSON.stringify({ defaultCity: "nope", cities: "nope", unit: "kelvin" }),
      "utf8",
    );
    expect(await loadState(dir)).toEqual(DEFAULT_STATE);
  });

  test("saveState escribe el JSON y luego se puede leer", async () => {
    const state: State = { defaultCity: madrid, cities: [madrid], unit: "celsius" };
    await saveState(state, dir);
    expect(readFileSync(stateFile(dir), "utf8")).toBe(JSON.stringify(state, null, 2));
    expect(await loadState(dir)).toEqual(state);
  });

  test("stateFile devuelve la ruta con state.json dentro del directorio", () => {
    expect(stateFile(dir)).toBe(`${dir}\\state.json`);
  });
});
