import type { State } from "../types/State.ts";
import { toggleAsk } from "../presentation/input.ts";
import { printSuccess } from "../presentation/output.ts";
import { setUnit } from "../storage/settingsStorage.ts";
import { UNIT_OPTIONS } from "../utils/constants.ts";
import { unitSymbol } from "../utils/format.ts";

export async function toggleUnit(state: State): Promise<State> {
  const unit = await toggleAsk(
    `Unidad actual: ${unitSymbol(state.unit)}. ¿Cambiar a cuál?`,
    UNIT_OPTIONS,
  );
  const next = setUnit(state, unit === "°F" ? "fahrenheit" : "celsius");
  printSuccess(`Unidad: ${unitSymbol(next.unit)}.`);
  return next;
}