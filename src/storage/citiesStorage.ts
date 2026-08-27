import { homedir } from "node:os";
import { join } from "node:path";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import type { City } from "../types/City.ts";
import type { State } from "../types/State.ts";
import { DEFAULT_UNIT } from "../utils/constants.ts";

const DEFAULT_DIR = join(homedir(), ".weather-cli");

export function stateFile(dir: string = DEFAULT_DIR): string {
  return join(dir, "state.json");
}

function defaultState(): State {
  return { defaultCity: null, cities: [], unit: DEFAULT_UNIT };
}

function isCity(value: unknown): value is City {
  if (typeof value !== "object" || value === null) return false;
  const city = value as Record<string, unknown>;
  return (
    typeof city.name === "string" &&
    typeof city.latitude === "number" &&
    typeof city.longitude === "number"
  );
}

function isState(value: unknown): value is State {
  if (typeof value !== "object" || value === null) return false;
  const state = value as Record<string, unknown>;
  const unit = state.unit;
  if (unit !== "celsius" && unit !== "fahrenheit") return false;
  if (!Array.isArray(state.cities) || !state.cities.every(isCity)) return false;
  if (state.defaultCity !== null && !isCity(state.defaultCity)) return false;
  return true;
}

export async function loadState(dir: string = DEFAULT_DIR): Promise<State> {
  try {
    const raw = await readFile(stateFile(dir), "utf8");
    const parsed: unknown = JSON.parse(raw);
    return isState(parsed) ? parsed : defaultState();
  } catch {
    return defaultState();
  }
}

export async function saveState(state: State, dir: string = DEFAULT_DIR): Promise<void> {
  await mkdir(dir, { recursive: true });
  await writeFile(stateFile(dir), JSON.stringify(state, null, 2), "utf8");
}

export function addCityToState(state: State, city: City): State {
  return {
    ...state,
    cities: [...state.cities, city],
    defaultCity: state.defaultCity ?? city,
  };
}

export function removeCityFromState(state: State, name: string): State {
  return {
    ...state,
    cities: state.cities.filter((city) => city.name !== name),
    defaultCity: state.defaultCity?.name === name ? null : state.defaultCity,
  };
}

export function setDefaultInState(state: State, city: City): State {
  return { ...state, defaultCity: city };
}