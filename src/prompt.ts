import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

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