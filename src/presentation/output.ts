import type { City } from "../types/City.ts";
import type { Unit } from "../types/Weather.ts";
import { BANNER, MENU_BORDER } from "../utils/constants.ts";
import { cyan, green, red, yellow } from "../utils/colors.ts";
import { unitSymbol } from "../utils/format.ts";

export function banner(): string {
  return cyan(BANNER);
}

export function printLine(text: string): void {
  console.log(text);
}

export function printError(text: string): void {
  console.log(red(`${text}\n`));
}

export function printSuccess(text: string): void {
  console.log(green(`${text}\n`));
}

export function printWarning(text: string): void {
  console.log(yellow(`${text}\n`));
}

export function weatherMessage(city: City, temperature: number, unit: Unit): string {
  const country = city.country ? `, ${city.country}` : "";
  return `  Clima en ${city.name}${country}: ${yellow(`${temperature} ${unitSymbol(unit)}`)}`;
}

export function printWeather(city: City, temperature: number, unit: Unit): void {
  printLine(`${weatherMessage(city, temperature, unit)}\n`);
}

export function menuFooter(): string {
  return cyan(MENU_BORDER);
}