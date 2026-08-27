import { homedir } from "node:os";
import { join } from "node:path";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import type { City, State } from "./types.ts";

const DIR = join(homedir(), ".weather-cli");
const FILE = join(DIR, "state.json");

function defaultState(): State {
  return { defaultCity: null, cities: [], unit: "celsius" };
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

export async function loadState(): Promise<State> {
  try {
    const raw = await readFile(FILE, "utf8");
    const parsed: unknown = JSON.parse(raw);
    return isState(parsed) ? parsed : defaultState();
  } catch {
    return defaultState();
  }
}

export async function saveState(state: State): Promise<void> {
  await mkdir(DIR, { recursive: true });
  await writeFile(FILE, JSON.stringify(state, null, 2), "utf8");
}