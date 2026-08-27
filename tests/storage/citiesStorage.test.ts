import { expect, test } from "bun:test";
import {
  addCityToState,
  loadState,
  removeCityFromState,
  saveState,
  setDefaultInState,
} from "../../src/storage/citiesStorage.ts";
import type { City } from "../../src/types/City.ts";
import type { State } from "../../src/types/State.ts";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const madrid: City = { name: "Madrid", latitude: 40.42, longitude: -3.7 };

async function tempDir(): Promise<string> {
  return mkdtemp(join(tmpdir(), "weather-cli-"));
}

test("loadState devuelve el estado por defecto si no existe el directorio", async () => {
  const dir = await tempDir();
  try {
    await expect(loadState(dir)).resolves.toEqual({
      defaultCity: null,
      cities: [],
      unit: "celsius",
    });
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("saveState y loadState hacen una vuelta completa", async () => {
  const dir = await tempDir();
  const state: State = {
    defaultCity: madrid,
    cities: [madrid],
    unit: "fahrenheit",
  };
  try {
    await saveState(state, dir);
    await expect(loadState(dir)).resolves.toEqual(state);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("loadState devuelve el estado por defecto si el JSON es inválido", async () => {
  const dir = await tempDir();
  try {
    await writeFile(join(dir, "state.json"), "no es json {", "utf8");
    await expect(loadState(dir)).resolves.toEqual({
      defaultCity: null,
      cities: [],
      unit: "celsius",
    });
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("loadState devuelve el estado por defecto si el estado no es válido", async () => {
  const dir = await tempDir();
  try {
    await mkdir(dir, { recursive: true });
    await writeFile(
      join(dir, "state.json"),
      JSON.stringify({ defaultCity: null, cities: [], unit: "kelvin" }),
      "utf8",
    );
    await expect(loadState(dir)).resolves.toEqual({
      defaultCity: null,
      cities: [],
      unit: "celsius",
    });
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("addCityToState agrega la ciudad y fija el default si no había", () => {
  const base: State = { defaultCity: null, cities: [], unit: "celsius" };
  const next = addCityToState(base, madrid);
  expect(next.cities).toEqual([madrid]);
  expect(next.defaultCity).toEqual(madrid);
  expect(base.cities).toHaveLength(0);
});

test("addCityToState no cambia el default si ya existía", () => {
  const barcelona: City = { name: "Barcelona", latitude: 41.39, longitude: 2.17 };
  const base: State = { defaultCity: barcelona, cities: [barcelona], unit: "celsius" };
  const next = addCityToState(base, madrid);
  expect(next.defaultCity).toEqual(barcelona);
  expect(next.cities).toEqual([barcelona, madrid]);
});

test("removeCityFromState elimina la ciudad y limpia el default", () => {
  const base: State = { defaultCity: madrid, cities: [madrid], unit: "celsius" };
  const next = removeCityFromState(base, "Madrid");
  expect(next.cities).toEqual([]);
  expect(next.defaultCity).toBeNull();
});

test("removeCityFromState conserva el default si no era la ciudad eliminada", () => {
  const madrid2: City = { name: "Madrid", latitude: 40.42, longitude: -3.7 };
  const base: State = {
    defaultCity: madrid2,
    cities: [madrid2, { name: "París", latitude: 48.86, longitude: 2.35 }],
    unit: "celsius",
  };
  const next = removeCityFromState(base, "París");
  expect(next.defaultCity).toEqual(madrid2);
  expect(next.cities).toEqual([madrid2]);
});

test("setDefaultInState establece la ciudad default sin mutar el estado", () => {
  const base: State = { defaultCity: null, cities: [madrid], unit: "celsius" };
  const next = setDefaultInState(base, madrid);
  expect(next.defaultCity).toEqual(madrid);
  expect(base.defaultCity).toBeNull();
  expect(next).not.toBe(base);
});