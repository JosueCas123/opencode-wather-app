import type { State } from "../types/State.ts";
import type { Unit } from "../types/Weather.ts";
import { loadState, saveState } from "./citiesStorage.ts";

export function setUnit(state: State, unit: Unit): State {
  return { ...state, unit };
}

export async function loadUnit(): Promise<Unit> {
  return (await loadState()).unit;
}

export async function saveUnit(unit: Unit): Promise<void> {
  const state = await loadState();
  await saveState(setUnit(state, unit));
}