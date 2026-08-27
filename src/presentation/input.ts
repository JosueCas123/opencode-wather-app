import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import type { City } from "../types/City.ts";
import type { State } from "../types/State.ts";
import { listCities } from "../actions/listCities.ts";
import { printError, printLine } from "./output.ts";

const rl = readline.createInterface({ input, output });

export function closePrompt(): void {
  rl.close();
}

export async function ask(question: string): Promise<string> {
  return (await rl.question(question)).trim();
}

export async function confirm(question: string): Promise<boolean> {
  const answer = (await ask(`${question} (s/n): `)).toLowerCase();
  return answer === "s" || answer === "y" || answer === "si" || answer === "yes";
}

export async function toggleAsk(
  question: string,
  options: [string, string],
): Promise<string> {
  const answer = (await ask(`${question} (1: ${options[0]} | 2: ${options[1]}): `)).trim();
  return answer === "2" ? options[1]! : options[0]!;
}

export async function pickCity(state: State, action: string): Promise<City | null> {
  if (state.cities.length === 0) {
    printError("No hay ciudades guardadas. Agregá una primero (opción 3).");
    return null;
  }
  printLine(`\n${action}:`);
  printLine(listCities(state));
  const raw = await ask(`\nElegí un número (1-${state.cities.length}, 0 para cancelar): `);
  const index = Number.parseInt(raw, 10) - 1;
  if (raw === "0") return null;
  const selected = state.cities[index];
  if (!selected) {
    printError("Opción inválida.");
    return null;
  }
  return selected;
}