import type { State } from "./State.ts";

export interface MenuOption {
  key: string;
  label: (state: State) => string;
  run: (state: State) => Promise<State>;
}